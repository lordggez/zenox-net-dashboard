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

  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(secret);

  return (
    providedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(providedBuffer, expectedBuffer)
  );
}

export async function POST(request: NextRequest) {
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

  try {
    const body = await request.json();

    const event = body?.event;
    const guildId = body?.guildId;

    if (
      typeof guildId !== "string" ||
      !/^\d{17,20}$/.test(guildId)
    ) {
      return NextResponse.json(
        { error: "invalid_guild_id" },
        { status: 400 }
      );
    }

    if (event === "joined") {
      const guildName =
        typeof body.guildName === "string"
          ? body.guildName.trim()
          : "";

      if (!guildName || guildName.length > 100) {
        return NextResponse.json(
          { error: "invalid_guild_name" },
          { status: 400 }
        );
      }

      const now = new Date();

      await db.guild.upsert({
        where: { id: guildId },
        create: {
          id: guildId,
          name: guildName,
          botPresent: true,
          botJoinedAt: now,
        },
        update: {
          name: guildName,
          botPresent: true,
          botJoinedAt: now,
          botLeftAt: null,
        },
      });

      return NextResponse.json({ success: true, event: "joined" });
    }

    if (event === "left") {
      await db.guild.updateMany({
        where: { id: guildId },
        data: {
          botPresent: false,
          botLeftAt: new Date(),
        },
      });

      return NextResponse.json({ success: true, event: "left" });
    }

    return NextResponse.json(
      { error: "invalid_event" },
      { status: 400 }
    );
  } catch (error) {
    console.error("[ZENOX] Kite event error:", error);

    return NextResponse.json(
      { error: "event_processing_failed" },
      { status: 500 }
    );
  }
}