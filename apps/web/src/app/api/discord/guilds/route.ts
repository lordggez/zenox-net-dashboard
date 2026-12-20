
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@repo/database";

export const dynamic = "force-dynamic";

type DiscordGuild = {
  id: string;
  name: string;
  icon: string | null;
  owner: boolean;
  permissions: string;
};

type StoredAuthToken = {
  discordAccessToken?: string;
};

function canManageGuild(guild: DiscordGuild): boolean {
  if (guild.owner) return true;

  try {
    const permissions = BigInt(guild.permissions || "0");
    const administrator = 0x8n;
    const manageGuild = 0x20n;

    return (
      (permissions & administrator) === administrator ||
      (permissions & manageGuild) === manageGuild
    );
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    return NextResponse.json(
      { error: "server_configuration_error" },
      { status: 500 }
    );
  }

  const cookieHeader = request.headers.get("cookie") ?? "";
  const secureCookie = cookieHeader.includes(
    "__Secure-authjs.session-token"
  );

  let token;

  try {
    token = await getToken({
      req: request,
      secret,
      secureCookie,
    });
  } catch {
    return NextResponse.json(
      { error: "invalid_session" },
      { status: 401 }
    );
  }

  const accessToken = (token as StoredAuthToken | null)
    ?.discordAccessToken;

  if (!accessToken) {
    return NextResponse.json(
      { error: "discord_login_required" },
      { status: 401 }
    );
  }

  try {
    const discordResponse = await fetch(
      "https://discord.com/api/v10/users/@me/guilds",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      }
    );

    if (!discordResponse.ok) {
      return NextResponse.json(
        { error: "discord_guild_fetch_failed" },
        { status: 502 }
      );
    }

    const allGuilds =
      (await discordResponse.json()) as DiscordGuild[];

    const manageableGuilds = allGuilds.filter(canManageGuild);
    const guildIds = manageableGuilds.map((guild) => guild.id);

    const storedGuilds = guildIds.length
      ? await db.guild.findMany({
          where: {
            id: { in: guildIds },
          },
          select: {
            id: true,
            botPresent: true,
          },
        })
      : [];

    const botPresence = new Map<string, boolean>(
      storedGuilds.map((guild) => [
        guild.id,
        guild.botPresent,
      ])
    );

    const guilds = manageableGuilds.map((guild) => {
      const iconExtension = guild.icon?.startsWith("a_")
        ? "gif"
        : "png";

      return {
        id: guild.id,
        name: guild.name,
        owner: guild.owner,
        iconUrl: guild.icon
          ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.${iconExtension}?size=128`
          : null,
        botPresent: botPresence.get(guild.id) ?? null,
      };
    });

    return NextResponse.json(
      {
        total: guilds.length,
        guilds,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("[ZENOX] Guild fetch error:", error);

    return NextResponse.json(
      { error: "unexpected_server_error" },
      { status: 500 }
    );
  }
}
