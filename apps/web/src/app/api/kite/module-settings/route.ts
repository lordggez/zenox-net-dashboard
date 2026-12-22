
import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@repo/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isAuthorized(request: NextRequest, secret: string) {
  const authorization = request.headers.get("authorization") ?? "";
  const provided = authorization.startsWith("Bearer ")
    ? authorization.slice(7).trim()
    : "";

  const a = Buffer.from(provided);
  const b = Buffer.from(secret);

  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request: NextRequest) {
  const secret = process.env.KITE_WEBHOOK_SECRET;

  if (!secret) {
    return NextResponse.json(
      { error: "server_configuration_error" },
      { status: 500 }
    );
  }

  if (!isAuthorized(request, secret)) {
    return NextResponse.json(
      { error: "unauthorized" },
      { status: 401 }
    );
  }

  const guildId = request.nextUrl.searchParams.get("guildId");
  const module = request.nextUrl.searchParams.get("module");

  if (!guildId || !/^\d{17,20}$/.test(guildId)) {
    return NextResponse.json(
      { error: "invalid_guild_id" },
      { status: 400 }
    );
  }

  if (module !== "welcome") {
    return NextResponse.json(
      { error: "invalid_module" },
      { status: 400 }
    );
  }

  try {
    const guild = await db.guild.findUnique({
      where: { id: guildId },
      select: { botPresent: true },
    });

    if (!guild?.botPresent) {
      return NextResponse.json(
        { error: "bot_not_in_guild" },
        { status: 409 }
      );
    }

    const settings = await db.guildModuleSettings.findUnique({
      where: {
        guildId_module: {
          guildId,
          module: "welcome",
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        guildId,
        module: "welcome",
        enabled: settings?.enabled ?? false,
        config: settings?.config ?? {},
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("[ZENOX] Kite settings error:", error);

    return NextResponse.json(
      { error: "settings_fetch_failed" },
      { status: 500 }
    );
  }
}
