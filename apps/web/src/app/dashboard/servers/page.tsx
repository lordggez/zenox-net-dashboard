
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { signIn } from "next-auth/react";

type Guild = {
  id: string;
  name: string;
  owner: boolean;
  iconUrl: string | null;
  botPresent: boolean | null;
};

type GuildResponse = {
  guilds?: Guild[];
  error?: string;
};

export default function ServerSelectionPage() {
  const [guilds, setGuilds] = useState<Guild[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadGuilds() {
      try {
        const response = await fetch("/api/discord/guilds", {
          cache: "no-store",
        });

        const data = (await response.json()) as GuildResponse;

        if (!response.ok) {
          throw new Error(data.error || "unexpected_error");
        }

        if (active) {
          setGuilds(data.guilds ?? []);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "unexpected_error"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadGuilds();

    return () => {
      active = false;
    };
  }, []);

  function getAddBotUrl(guildId: string) {
    const params = new URLSearchParams({
      client_id: "1576704580279075129",
      permissions: "8",
      scope: "bot applications.commands",
      guild_id: guildId,
      disable_guild_select: "true",
    });

    return `https://discord.com/oauth2/authorize?${params.toString()}`;
  }

  function renderServerCard(guild: Guild) {
    const isAdded = guild.botPresent === true;

    const content = (
      <>
        <div className="zenox-server-info">
          <div className="zenox-server-avatar">
            {guild.iconUrl ? (
              <img src={guild.iconUrl} alt="" />
            ) : (
              <span>
                {guild.name.slice(0, 2).toUpperCase()}
              </span>
            )}
          </div>

          <div className="zenox-server-details">
            <div className="zenox-server-name" dir="auto">
              {guild.name}
            </div>

            <div className="zenox-server-id">
              ID: {guild.id.slice(-4)}
            </div>
          </div>
        </div>

        <div className="zenox-server-action">
          {isAdded ? (
            <span className="zenox-added-badge">
              <span className="zenox-added-dot" />
              Added
            </span>
          ) : guild.botPresent === false ? (
            <div className="zenox-not-added-group">
              <span className="zenox-not-added">
                Not added
              </span>

              <span className="zenox-add-text">
                + Add ZENOX
              </span>
            </div>
          ) : (
            <div className="zenox-not-added-group">
              <span className="zenox-pending">
                Pending verification
              </span>

              <span className="zenox-add-text">
                + Add ZENOX
              </span>
            </div>
          )}
        </div>
      </>
    );

    // Bot confirmed present: open server dashboard.
    if (isAdded) {
      return (
        <Link
          key={guild.id}
          href={`/dashboard/${guild.id}`}
          className="zenox-server-card"
          aria-label={`Open dashboard for ${guild.name}`}
        >
          {content}
        </Link>
      );
    }

    // Bot absent OR not verified: open Discord authorization.
    return (
      <a
        key={guild.id}
        href={getAddBotUrl(guild.id)}
        className="zenox-server-card"
        aria-label={
          guild.botPresent === false
            ? `Add ZENOX to ${guild.name}`
            : `Verify or add ZENOX to ${guild.name}`
        }
      >
        {content}
      </a>
    );
  }

  return (
    <main className="zenox-server-page">
      <style>{`
        .zenox-server-page {
          min-height: 100vh;
          width: 100%;
          background: #040d18;
          color: #ffffff;
          padding: 44px 24px 60px;
        }

        .zenox-server-container {
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
        }

        .zenox-server-heading {
          margin: 0;
          color: #ffffff;
          font-size: 32px;
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: -0.8px;
          text-align: left;
        }

        .zenox-server-subtitle {
          margin-top: 6px;
          color: #7d8b9c;
          font-size: 14px;
          line-height: 1.5;
          text-align: left;
        }

        .zenox-server-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-top: 28px;
        }

        .zenox-server-card {
          width: 100%;
          min-width: 0;
          min-height: 96px;
          padding: 18px 20px;

          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;

          background: #0c2036;
          border: 1px solid #142d49;
          border-radius: 12px;

          color: #ffffff;
          font-family: inherit;
          text-decoration: none;
          text-align: left;
          direction: ltr;

          cursor: pointer;

          transition:
            border-color 200ms ease,
            box-shadow 200ms ease,
            background 200ms ease;
        }

        .zenox-server-card:hover,
        .zenox-server-card:focus-visible {
          background: #0e253e;
          border-color: #38bdf8;
          box-shadow:
            0 0 18px rgba(56, 189, 248, 0.35),
            0 0 4px rgba(56, 189, 248, 0.2);
          outline: none;
        }

        .zenox-server-info {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
          min-width: 0;
        }

        .zenox-server-avatar {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          overflow: hidden;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #071320;
          border: 1px solid #1a3552;
          color: #dbeafe;
          font-size: 13px;
          font-weight: 700;
        }

        .zenox-server-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .zenox-server-details {
          flex: 1;
          min-width: 0;
        }

        .zenox-server-name {
          color: #ffffff;
          font-size: 14.5px;
          font-weight: 600;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .zenox-server-id {
          margin-top: 3px;
          color: #7d8b9c;
          font-size: 12px;
          line-height: 1.4;
        }

        .zenox-server-action {
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: center;
          gap: 3px;
          text-align: right;
        }

        .zenox-added-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 9999px;
          background: #0b3b34;
          border: 1px solid #145c4f;
          color: #4ade80;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
        }

        .zenox-added-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #22c55e;
        }

        .zenox-not-added {
          color: #7d8b9c;
          font-size: 11.5px;
          font-weight: 400;
          white-space: nowrap;
        }

        .zenox-not-added-group {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 3px;
        }

        .zenox-add-text {
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
          background: linear-gradient(
            100deg,
            #ffffff 0%,
            #dcfce7 35%,
            #4ade80 72%,
            #16a34a 100%
          );
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .zenox-server-card:hover .zenox-add-text {
          text-decoration: underline;
          text-decoration-color: #4ade80;
          text-underline-offset: 3px;
        }

        .zenox-pending {
          color: #a5b4c3;
          font-size: 11.5px;
          white-space: nowrap;
        }

        .zenox-loading,
        .zenox-empty,
        .zenox-error {
          margin-top: 28px;
          padding: 35px 20px;
          border-radius: 12px;
          border: 1px solid #142d49;
          background: #0c2036;
          text-align: center;
          color: #7d8b9c;
          font-size: 14px;
        }

        .zenox-error {
          color: #fca5a5;
        }

        .zenox-login-button {
          margin-top: 18px;
          padding: 10px 18px;
          border-radius: 8px;
          background: #2563eb;
          color: white;
          font-weight: 600;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .zenox-server-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .zenox-server-page {
            padding: 36px 16px 48px;
          }

          .zenox-server-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .zenox-server-heading {
            font-size: 28px;
          }

          .zenox-server-card {
            padding: 18px 16px;
          }
        }

        @media (max-width: 360px) {
          .zenox-server-card {
            padding: 15px 12px;
            gap: 8px;
          }

          .zenox-server-info {
            gap: 9px;
          }

          .zenox-server-action {
            max-width: 120px;
          }

          .zenox-add-text {
            font-size: 11px;
          }
        }
      `}</style>

      <section className="zenox-server-container" dir="ltr">
        <header>
          <h1 className="zenox-server-heading">
            Select a Server
          </h1>

          <p className="zenox-server-subtitle">
            Available servers: {loading ? "..." : guilds.length}
          </p>
        </header>

        {loading && (
          <div className="zenox-loading">
            Loading servers...
          </div>
        )}

        {!loading && error && (
          <div className="zenox-error">
            <p>Could not load your servers.</p>

            <p style={{ marginTop: 8 }}>
              {error}
            </p>

            {error === "discord_login_required" && (
              <button
                type="button"
                className="zenox-login-button"
                onClick={() =>
                  signIn("discord", {
                    redirectTo: "/dashboard/servers",
                  })
                }
              >
                Connect Discord
              </button>
            )}
          </div>
        )}

        {!loading && !error && guilds.length === 0 && (
          <div className="zenox-empty">
            No servers available.
          </div>
        )}

        {!loading && !error && guilds.length > 0 && (
          <div className="zenox-server-grid">
            {guilds.map(renderServerCard)}
          </div>
        )}
      </section>
    </main>
  );
}
