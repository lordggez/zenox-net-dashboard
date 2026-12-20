
"use client";

import { useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
  const [guilds, setGuilds] = useState<Guild[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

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

        if (active) setGuilds(data.guilds ?? []);
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "unexpected_error"
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadGuilds();

    return () => {
      active = false;
    };
  }, []);

  const filteredGuilds = guilds.filter((guild) =>
    guild.name.toLowerCase().includes(search.toLowerCase())
  );

  function addBot(guildId: string) {
    const params = new URLSearchParams({
      client_id: "1576704580279075129",
      permissions: "8",
      scope: "bot applications.commands",
      guild_id: guildId,
      disable_guild_select: "true",
    });

    window.location.href =
      `https://discord.com/oauth2/authorize?${params.toString()}`;
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#090E1C] text-white"
    >
      <style>{`
        @keyframes zenoxAddBotGradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes zenoxAddBotGlow {
          0%, 100% {
            box-shadow:
              0 0 10px rgba(34, 197, 94, 0.12),
              0 4px 15px rgba(22, 163, 74, 0.10);
          }
          50% {
            box-shadow:
              0 0 22px rgba(34, 197, 94, 0.28),
              0 4px 24px rgba(22, 163, 74, 0.20);
          }
        }

        .zenox-add-bot-button {
          background-image: linear-gradient(
            115deg,
            #f0fff4 0%,
            #bbf7d0 20%,
            #4ade80 42%,
            #16a34a 60%,
            #dcfce7 80%,
            #86efac 100%
          );
          background-size: 250% 250%;
          background-position: 0% 50%;
          animation:
            zenoxAddBotGradient 4s ease-in-out infinite,
            zenoxAddBotGlow 3s ease-in-out infinite;
          color: #064e3b;
          border: 1px solid rgba(187, 247, 208, 0.65);
          transition:
            transform 200ms ease,
            filter 200ms ease;
        }

        .zenox-add-bot-button:hover {
          filter: brightness(1.08);
          transform: translateY(-2px);
        }

        .zenox-add-bot-button:active {
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .zenox-add-bot-button {
            animation: none;
            background-position: 50% 50%;
          }
        }
      `}</style>

      <header className="border-b border-white/[0.08] bg-[#0C1323]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <a href="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 text-xl font-black">
              Z
            </div>

            <div>
              <h1 className="text-sm font-black">
                么 ᴢᴇɴᴏx・ɴᴇᴛ 么
              </h1>
              <p className="mt-1 text-[9px] tracking-[3px] text-blue-300/60">
                NEXUS DASHBOARD
              </p>
            </div>
          </a>

          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-[10px] font-bold text-emerald-300">
            DISCORD CONNECTED
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="mb-9">
          <p className="mb-3 text-xs font-bold tracking-widest text-blue-400">
            ZENOX NEXUS
          </p>

          <h2 className="text-3xl font-black sm:text-4xl">
            اختر سيرفرك
          </h2>

          <p className="mt-3 text-sm text-slate-400">
            اختر سيرفر Discord الذي تريد إدارته باستخدام ZENOX.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3">
              <span className="text-xs text-slate-400">
                السيرفرات المتاحة
              </span>
              <p className="mt-1 text-2xl font-black text-blue-300">
                {loading ? "..." : guilds.length}
              </p>
            </div>

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ابحث عن سيرفر..."
              className="w-full rounded-xl border border-white/10 bg-[#111A2B] px-4 py-3 text-sm outline-none transition focus:border-blue-500 sm:w-64"
            />
          </div>
        </div>

        {loading && (
          <div className="rounded-2xl border border-white/10 bg-[#111A2B] px-5 py-16 text-center text-sm text-slate-400">
            جاري تحميل السيرفرات...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-8 text-center">
            <p className="font-bold text-red-300">
              تعذر تحميل السيرفرات
            </p>

            <p className="mt-3 text-sm text-slate-400">
              {error}
            </p>

            {error === "discord_login_required" && (
              <button
                onClick={() =>
                  signIn("discord", {
                    redirectTo: "/dashboard/servers",
                  })
                }
                className="mt-5 rounded-xl bg-blue-600 px-6 py-3 font-bold"
              >
                ربط حساب Discord
              </button>
            )}
          </div>
        )}

        {!loading && !error && filteredGuilds.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#111A2B] py-16 text-center text-slate-400">
            لا توجد سيرفرات مطابقة.
          </div>
        )}

        {!loading && !error && (
          <div className="space-y-4">
            {filteredGuilds.map((guild) => (
              <article
                key={guild.id}
                className="rounded-2xl border border-white/[0.09] bg-[#111A2B] p-5 transition duration-200 hover:border-blue-500/40 hover:bg-[#151F33] sm:p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-4">
                    {guild.iconUrl ? (
                      <img
                        src={guild.iconUrl}
                        alt=""
                        className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-1 ring-white/10 sm:h-[76px] sm:w-[76px]"
                      />
                    ) : (
                      <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 text-2xl font-black sm:h-[76px] sm:w-[76px]">
                        {guild.name.slice(0, 1)}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="truncate text-base font-bold sm:text-lg">
                        {guild.name}
                      </h3>

                      <p className="mt-2 text-xs text-slate-500">
                        ID: {guild.id.slice(-4)}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-3 sm:min-w-[190px] sm:items-end">
                    <span
                      className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-bold sm:self-end ${
                        guild.botPresent === true
                          ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                          : guild.botPresent === false
                            ? "border-red-400/20 bg-red-400/10 text-red-300"
                            : "border-amber-400/20 bg-amber-400/10 text-amber-300"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          guild.botPresent === true
                            ? "bg-emerald-400"
                            : guild.botPresent === false
                              ? "bg-red-400"
                              : "bg-amber-400"
                        }`}
                      />

                      {guild.botPresent === true
                        ? "متصل"
                        : guild.botPresent === false
                          ? "غير موجود"
                          : "بانتظار تحقق"}
                    </span>

                    {guild.botPresent === true ? (
                      <button
                        onClick={() =>
                          router.push(`/dashboard/${guild.id}`)
                        }
                        className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold transition hover:bg-blue-500"
                      >
                        فتح لوحة السيرفر ←
                      </button>
                    ) : (
                      <button
                        onClick={() => addBot(guild.id)}
                        className="zenox-add-bot-button w-full rounded-xl px-5 py-3 text-sm font-extrabold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A2B]"
                      >
                        + إضافة ZENOX إلى السيرفر
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-slate-600">
          么 ᴢᴇɴᴏx・ɴᴇᴛ 么 · NEXUS DASHBOARD
        </p>
      </section>
    </main>
  );
}
