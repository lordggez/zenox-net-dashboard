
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
      className="relative min-h-screen overflow-hidden bg-[#080D1D] text-white"
    >
      <div className="pointer-events-none fixed -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[140px]" />

      <header className="relative z-10 border-b border-white/10 bg-[#090D1B]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 text-xl font-black shadow-lg shadow-blue-500/30">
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

          <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs text-blue-300">
            DISCORD CONNECTED
          </span>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-14">
        <p className="mb-5 text-xs font-bold tracking-widest text-blue-300">
          ZENOX NEXUS
        </p>

        <h2 className="text-4xl font-black sm:text-5xl">
          اختر سيرفرك

          <span className="mt-3 block bg-gradient-to-l from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
            Your community starts here.
          </span>
        </h2>

        <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-400">
          اختر سيرفر Discord الذي تريد إدارته باستخدام ZENOX.
          اضغط على السيرفر لفتح لوحة التحكم الخاصة به.
        </p>

        <div className="my-9 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <p className="text-xs text-slate-400">
              السيرفرات المتاحة
            </p>

            <p className="mt-3 text-4xl font-black text-blue-300">
              {loading ? "..." : guilds.length}
            </p>
          </div>

          <div className="rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/15 to-violet-500/10 p-6">
            <p className="text-xs text-slate-400">
              حساب Discord
            </p>

            <p className="mt-3 text-xl font-bold">
              متصل بنجاح
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-xl font-bold">سيرفراتك</h3>

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="ابحث عن سيرفر..."
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none focus:border-blue-400 sm:max-w-xs"
          />
        </div>

        {loading && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] py-20 text-center text-slate-400">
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
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] py-16 text-center">
            لا توجد سيرفرات مطابقة.
          </div>
        )}

        {!loading && !error && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGuilds.map((guild) => (
              <article
                key={guild.id}
                className="rounded-2xl border border-white/10 bg-[#11182B]/90 p-5 transition hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div className="flex items-center gap-4">
                  {guild.iconUrl ? (
                    <img
                      src={guild.iconUrl}
                      alt=""
                      className="h-14 w-14 rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-xl font-black">
                      {guild.name.slice(0, 1)}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h4 className="truncate font-bold">
                      {guild.name}
                    </h4>

                    <p className="mt-1 text-xs text-slate-500">
                      ID: {guild.id}
                    </p>
                  </div>
                </div>

                <div
                  className={`mt-5 rounded-lg border px-3 py-2 text-center text-[10px] ${
                    guild.botPresent === true
                      ? "border-emerald-400/20 bg-emerald-400/5 text-emerald-300"
                      : guild.botPresent === false
                        ? "border-red-400/20 bg-red-400/5 text-red-300"
                        : "border-amber-400/20 bg-amber-400/5 text-amber-300"
                  }`}
                >
                  {guild.botPresent === true
                    ? "متصل"
                    : guild.botPresent === false
                      ? "غير موجود"
                      : "بانتظار تحقق"}
                </div>

                <button
                  onClick={() =>
                    router.push(`/dashboard/${guild.id}`)
                  }
                  className="mt-4 w-full rounded-xl bg-gradient-to-l from-blue-600 to-indigo-600 px-4 py-3 text-sm font-bold shadow-lg shadow-blue-600/20 transition hover:brightness-110"
                >
                  فتح لوحة السيرفر ←
                </button>

                {guild.botPresent !== true && (
                  <button
                    onClick={() => addBot(guild.id)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-slate-300 hover:bg-white/10"
                  >
                    + إضافة ZENOX إلى السيرفر
                  </button>
                )}
              </article>
            ))}
          </div>
        )}

        <p className="mt-8 text-center text-xs leading-7 text-slate-500">
          يتم تحديث حالة بوت ZENOX تلقائيًا.
        </p>
      </section>
    </main>
  );
}
