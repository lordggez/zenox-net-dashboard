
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
        @keyframes zenox-gradient-flow {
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

        @keyframes zenox-shine {
          0% {
            transform: translateX(-180%) skewX(-22deg);
          }
          100% {
            transform: translateX(450%) skewX(-22deg);
          }
        }

        @keyframes zenox-glow {
          0%, 100% {
            box-shadow: 0 3px 12px rgba(34,197,94,.16);
          }
          50% {
            box-shadow:
              0 3px 22px rgba(34,197,94,.32),
              0 0 12px rgba(187,247,208,.25);
          }
        }

        .zenox-add-button {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          min-height: 44px;
          background: linear-gradient(
            110deg,
            #F0FFF4 0%,
            #BBF7D0 20%,
            #4ADE80 42%,
            #16A34A 60%,
            #ECFDF5 80%,
            #86EFAC 100%
          );
          background-size: 300% 300%;
          background-position: 0% 50%;
          color: #064E3B;
          border: 1px solid rgba(187,247,208,.8);
          animation:
            zenox-gradient-flow 3s ease-in-out infinite,
            zenox-glow 2.5s ease-in-out infinite;
          transition: filter .2s ease, transform .2s ease;
        }

        .zenox-add-button::after {
          content: "";
          position: absolute;
          z-index: 0;
          top: -50%;
          bottom: -50%;
          left: 0;
          width: 28%;
          pointer-events: none;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,.25),
            rgba(255,255,255,.95),
            rgba(255,255,255,.25),
            transparent
          );
          animation: zenox-shine 2.2s ease-in-out infinite;
        }

        .zenox-add-button > span {
          position: relative;
          z-index: 1;
        }

        .zenox-add-button:hover {
          filter: brightness(1.08);
          transform: translateY(-2px);
        }

        .zenox-add-button:active {
          transform: scale(.98);
        }

        @media (prefers-reduced-motion: reduce) {
          .zenox-add-button,
          .zenox-add-button::after {
            animation: none;
          }

          .zenox-add-button {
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

                  <div className="flex shrink-0 flex-col gap-3 sm:min-w-[210px] sm:items-end">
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
                        className="w-full rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold transition hover:bg-blue-500"
                      >
                        فتح لوحة السيرفر ←
                      </button>
                    ) : (
                      <button
                        onClick={() => addBot(guild.id)}
                        className="zenox-add-button w-full rounded-xl px-4 py-2.5 text-sm font-extrabold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A2B]"
                      >
                        <span>+ إضافة ZENOX إلى السيرفر</span>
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
