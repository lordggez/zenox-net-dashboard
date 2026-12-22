
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@repo/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowedModules = new Set([
  "welcome",
  "tickets",
  "autorole",
  "logs",
  "suggestions",
  "moderation",
]);

type RouteContext = {
  params: Promise<{
    guildId: string;
    module: string;
  }>;
};

type DiscordGuild = {
  id: string;
  owner: boolean;
  permissions: string;
};

function canManageGuild(guild: DiscordGuild) {
  if (guild.owner) return true;

  try {
    const permissions = BigInt(guild.permissions || "0");
    return (
      (permissions & 0x8n) === 0x8n ||
      (permissions & 0x20n) === 0x20n
    );
  } catch {
    return false;
  }
}

async function authorize(
  request: NextRequest,
  guildId: string
): Promise<NextResponse | null> {
  if (!/^\d{17,20}$/.test(guildId)) {
    return NextResponse.json(
      { error: "invalid_guild_id" },
      { status: 400 }
    );
  }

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

  const token = await getToken({
    req: request,
    secret,
    secureCookie,
  });

  const accessToken = (
    token as { discordAccessToken?: string } | null
  )?.discordAccessToken;

  if (!accessToken) {
    return NextResponse.json(
      { error: "discord_login_required" },
      { status: 401 }
    );
  }

  const response = await fetch(
    "https://discord.com/api/v10/users/@me/guilds",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    return NextResponse.json(
      { error: "discord_guild_fetch_failed" },
      { status: 502 }
    );
  }

  const guilds = (await response.json()) as DiscordGuild[];
  const guild = guilds.find((item) => item.id === guildId);

  if (!guild || !canManageGuild(guild)) {
    return NextResponse.json(
      { error: "guild_access_denied" },
      { status: 403 }
    );
  }

  const storedGuild = await db.guild.findUnique({
    where: { id: guildId },
    select: { botPresent: true },
  });

  if (!storedGuild?.botPresent) {
    return NextResponse.json(
      { error: "bot_not_in_guild" },
      { status: 409 }
    );
  }

  return null;
}

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { guildId, module } = await context.params;

    if (!allowedModules.has(module)) {
      return NextResponse.json(
        { error: "invalid_module" },
        { status: 400 }
      );
    }

    const denied = await authorize(request, guildId);
    if (denied) return denied;

    const settings = await db.guildModuleSettings.findUnique({
      where: {
        guildId_module: { guildId, module },
      },
    });

    return NextResponse.json({
      success: true,
      settings: {
        enabled: settings?.enabled ?? false,
        config: settings?.config ?? {},
      },
    });
  } catch (error) {
    console.error("[ZENOX] Settings GET error:", error);

    return NextResponse.json(
      { error: "settings_fetch_failed" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { guildId, module } = await context.params;

    if (!allowedModules.has(module)) {
      return NextResponse.json(
        { error: "invalid_module" },
        { status: 400 }
      );
    }

    const denied = await authorize(request, guildId);
    if (denied) return denied;

    const body = await request.json();

    if (typeof body?.enabled !== "boolean") {
      return NextResponse.json(
        { error: "invalid_enabled_value" },
        { status: 400 }
      );
    }

    const config = body?.config;

    if (
      !config ||
      typeof config !== "object" ||
      Array.isArray(config)
    ) {
      return NextResponse.json(
        { error: "invalid_config" },
        { status: 400 }
      );
    }

    const serialized = JSON.stringify(config);

    if (!serialized || serialized.length > 12000) {
      return NextResponse.json(
        { error: "config_too_large" },
        { status: 413 }
      );
    }

    const safeConfig = JSON.parse(serialized);

    const settings = await db.guildModuleSettings.upsert({
      where: {
        guildId_module: { guildId, module },
      },
      create: {
        guildId,
        module,
        enabled: body.enabled,
        config: safeConfig,
      },
      update: {
        enabled: body.enabled,
        config: safeConfig,
      },
    });

    return NextResponse.json({
      success: true,
      settings: {
        enabled: settings.enabled,
        config: settings.config,
      },
    });
  } catch (error) {
    console.error("[ZENOX] Settings PUT error:", error);

    return NextResponse.json(
      { error: "settings_save_failed" },
      { status: 500 }
    );
  }
}
