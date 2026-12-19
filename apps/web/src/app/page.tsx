
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

const inviteUrl =
  "https://discord.com/oauth2/authorize?client_id=1576704580279075129&permissions=8&scope=bot%20applications.commands";

export default function HomePage() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const ar = lang === "ar";

  const handleDashboardClick = () => {
    void signIn("discord", {
      redirectTo: "/dashboard/servers",
    });
  };

  const t = ar
    ? {
        home: "الرئيسية",
        blog: "المدونة",
        support: "الدعم",
        dashboard: "لوحة التحكم",
        badge: "بوت Discord لإدارة مجتمعك",
        title1: "مجتمعك يستحق",
        title2: "إدارة أفضل.",
        description:
          "خلّي إدارة سيرفر Discord أسهل مع ZENOX. أدوات مجتمعك في مكان واحد، وتجربة مرتبة لك ولأعضائك.",
        start: "اكتشف ZENOX",
        openDashboard: "لوحة التحكم",
        stats: "ZENOX بالأرقام",
        servers: "السيرفرات",
        members: "الأعضاء",
        commands: "الأوامر",
        liveNote: "ستظهر الإحصائيات الحقيقية بعد ربط بيانات البوت.",
        blogTitle: "آخر أخبار ZENOX",
        blogText: "تابع التحديثات والأخبار الجديدة الخاصة بالمشروع.",
        soon: "قريباً",
        supportTitle: "نحن هنا للمساعدة",
        supportText: "تحتاج مساعدة أو عندك استفسار؟ تابع صفحة الدعم.",
        ready: "جاهز تبدأ؟",
        readyText: "أضف ZENOX إلى سيرفرك وابدأ بتنظيم مجتمعك.",
        add: "Add to Discord",
        footer: "صُنع لمجتمعات Discord.",
      }
    : {
        home: "Home",
        blog: "Blog",
        support: "Support",
        dashboard: "Dashboard",
        badge: "Your Discord community assistant",
        title1: "Your community",
        title2: "deserves better.",
        description:
          "Make managing your Discord server easier with ZENOX. Your community tools in one place.",
        start: "Explore ZENOX",
        openDashboard: "Dashboard",
        stats: "ZENOX in numbers",
        servers: "Servers",
        members: "Members",
        commands: "Commands",
        liveNote: "Real statistics will appear once bot data is connected.",
        blogTitle: "Latest from ZENOX",
        blogText: "Stay tuned for project news and updates.",
        soon: "Coming soon",
        supportTitle: "We're here to help",
        supportText: "Need help or have a question? Visit our support page.",
        ready: "Ready to start?",
        readyText: "Add ZENOX to your server and start building your community.",
        add: "Add to Discord",
        footer: "Made for Discord communities.",
      };

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className="min-h-screen overflow-hidden bg-[#09090b] text-white"
    >
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#09090b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#5865f2] text-2xl font-black shadow-lg shadow-indigo-500/20">
              么
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-wide">
                么 ᴢᴇɴᴏx・ɴᴇᴛ 么
              </div>
              <div className="mt-1 text-[9px] tracking-[3px] text-gray-500">
                DISCORD BOT
              </div>
            </div>
          </a>

          <nav className="flex flex-wrap items-center gap-5 text-sm text-gray-400">
            <a href="#home" className="transition hover:text-white">
              {t.home}
            </a>
            <a href="#blog" className="transition hover:text-white">
              {t.blog}
            </a>
            <a href="#support" className="transition hover:text-white">
              {t.support}
            </a>

            <button
              type="button"
              onClick={handleDashboardClick}
              className="rounded-lg bg-white px-4 py-2 font-bold text-black transition hover:bg-gray-200"
            >
              {t.dashboard}
            </button>

            <button
              onClick={() => setLang(ar ? "en" : "ar")}
              className="rounded-lg border border-white/10 px-3 py-2 text-white transition hover:bg-white/10"
            >
              {ar ? "EN" : "AR"}
            </button>
          </nav>
        </div>
      </header>

      <section
        id="home"
        className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-32"
      >
        <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-indigo-600/15 blur-[130px]" />

        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-xs font-semibold text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            {t.badge}
          </div>

          <h1 className="text-5xl font-black leading-[1.2] tracking-tight sm:text-6xl lg:text-7xl">
            {t.title1}
            <span className="mt-2 block bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              {t.title2}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
            {t.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#ready"
              className="rounded-xl bg-[#5865f2] px-7 py-4 text-sm font-bold shadow-xl shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-[#4752c4]"
            >
              {t.start}
            </a>

            <button
              type="button"
              onClick={handleDashboardClick}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-bold transition hover:bg-white/10"
            >
              {t.openDashboard}
            </button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute inset-8 rounded-full bg-indigo-600/20 blur-[90px]" />
          <div className="relative rounded-3xl border border-white/10 bg-[#111116] p-6 shadow-2xl shadow-black/50 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-5">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#5865f2] text-xl font-black">
                  么
                </div>
                <div>
                  <p className="text-sm font-bold">ZENOX</p>
                  <p className="mt-1 text-xs text-gray-500">
                    Community overview
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1 text-[10px] text-green-400">
                ONLINE
              </span>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                ["01", ar ? "إدارة منظمة" : "Organized management"],
                ["02", ar ? "تجربة أسهل" : "Simple experience"],
                ["03", ar ? "مجتمع أقوى" : "Better community"],
                ["04", ar ? "كل شيء بمكان واحد" : "Everything in one place"],
              ].map(([number, label]) => (
                <div
                  key={number}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5"
                >
                  <p className="text-xs font-bold text-indigo-400">{number}</p>
                  <p className="mt-4 text-sm font-semibold text-gray-200">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-indigo-400/20 bg-indigo-500/[0.08] p-5">
              <div className="flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
                <p className="text-sm font-semibold text-indigo-200">
                  么 ᴢᴇɴᴏx・ɴᴇᴛ 么
                </p>
              </div>
              <p className="mt-3 text-xs leading-6 text-gray-400">
                {t.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.02] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-black">{t.stats}</h2>
            <p className="mt-3 text-sm text-gray-500">{t.liveNote}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              [t.servers, "—"],
              [t.members, "—"],
              [t.commands, "—"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/[0.07] bg-[#111116] p-7 text-center"
              >
                <p className="text-4xl font-black text-white">{value}</p>
                <p className="mt-3 text-sm text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-20 md:grid-cols-2 lg:px-8">
        <div
          id="blog"
          className="rounded-2xl border border-white/[0.07] bg-[#111116] p-8"
        >
          <p className="text-xs font-bold tracking-widest text-indigo-400">
            ZENOX BLOG
          </p>
          <h2 className="mt-4 text-2xl font-bold">{t.blogTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-gray-400">{t.blogText}</p>
          <span className="mt-6 inline-block rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-gray-400">
            {t.soon}
          </span>
        </div>

        <div
          id="support"
          className="rounded-2xl border border-white/[0.07] bg-[#111116] p-8"
        >
          <p className="text-xs font-bold tracking-widest text-indigo-400">
            ZENOX SUPPORT
          </p>
          <h2 className="mt-4 text-2xl font-bold">{t.supportTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-gray-400">
            {t.supportText}
          </p>
          <span className="mt-6 inline-block rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-gray-400">
            {t.soon}
          </span>
        </div>
      </section>

      <section id="ready" className="px-5 pb-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-[#17182c] to-[#111116] px-6 py-16 text-center sm:px-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-[90px]" />
          <div className="relative">
            <p className="text-xs font-bold tracking-[3px] text-indigo-300">
              么 ZENOX・NET 么
            </p>
            <h2 className="mt-5 text-4xl font-black sm:text-5xl">
              {t.ready}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              {t.readyText}
            </p>
            <a
              href={inviteUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex rounded-xl bg-[#5865f2] px-8 py-4 text-sm font-extrabold shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-[#4752c4]"
            >
              {t.add} <span className="mx-2">↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.07] px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-xs text-gray-500">
          <p>么 ᴢᴇɴᴏx・ɴᴇᴛ 么</p>
          <p>{t.footer}</p>
        </div>
      </footer>
    </main>
  );
}
