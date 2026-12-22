"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type PageId =
  | "overview" | "moderation" | "channel-locks" | "protection"
  | "logs" | "tickets" | "forms" | "points" | "shop" | "welcome"
  | "giveaways" | "suggestions" | "roles" | "embeds" | "media"
  | "server-messages" | "tempvoice" | "notifications" | "stats"
  | "builder" | "commands" | "custom-commands" | "voting"
  | "backups" | "premium" | "settings";

type Guild = {
  id: string;
  name: string;
  iconUrl: string | null;
};

type DashboardItem = {
  id: PageId;
  icon: string;
  title: string;
};

type WelcomeConfig = {
  welcomeEnabled: boolean;
  welcomeChannelId: string;
  welcomeMessage: string;
  goodbyeEnabled: boolean;
  goodbyeChannelId: string;
  goodbyeMessage: string;
};

type SettingsResponse = {
  success?: boolean;
  error?: string;
  settings?: {
    enabled?: boolean;
    config?: Partial<WelcomeConfig>;
  };
};

const defaultWelcomeConfig: WelcomeConfig = {
  welcomeEnabled: false,
  welcomeChannelId: "",
  welcomeMessage: "أهلاً بك في سيرفرنا! 🎉",
  goodbyeEnabled: false,
  goodbyeChannelId: "",
  goodbyeMessage: "غادر أحد الأعضاء السيرفر. 👋",
};

const groups: { title: string; items: DashboardItem[] }[] = [
  {
    title: "الإدارة",
    items: [
      { id: "overview", icon: "📊", title: "نظرة عامة" },
      { id: "moderation", icon: "🔨", title: "الإشراف" },
      { id: "channel-locks", icon: "🔒", title: "قفل القنوات" },
      { id: "protection", icon: "🛡️", title: "الحماية" },
      { id: "logs", icon: "📋", title: "السجلات" },
    ],
  },
  {
    title: "التفاعل",
    items: [
      { id: "tickets", icon: "🎟️", title: "التذاكر" },
      { id: "forms", icon: "📨", title: "النماذج والطلبات" },
      { id: "points", icon: "💰", title: "النقاط" },
      { id: "shop", icon: "🛒", title: "المتجر" },
      { id: "welcome", icon: "👋", title: "الترحيب والخروج" },
      { id: "giveaways", icon: "🎉", title: "السحوبات" },
      { id: "suggestions", icon: "💡", title: "الاقتراحات" },
    ],
  },
  {
    title: "الأدوات",
    items: [
      { id: "roles", icon: "🏷️", title: "الرتب الذاتية" },
      { id: "embeds", icon: "📝", title: "صانع الإمبد" },
      { id: "media", icon: "🖼️", title: "الوسائط" },
    ],
  },
  {
    title: "السيرفر",
    items: [
      { id: "server-messages", icon: "📨", title: "رسائل السيرفر" },
      { id: "tempvoice", icon: "🔊", title: "القنوات الصوتية المؤقتة" },
      { id: "notifications", icon: "🔔", title: "الإشعارات" },
      { id: "stats", icon: "📈", title: "قنوات الإحصائيات" },
      { id: "builder", icon: "🏗️", title: "بنّاء السيرفر" },
      { id: "commands", icon: "⌨️", title: "الأوامر" },
      { id: "custom-commands", icon: "✨", title: "أوامر مخصصة" },
      { id: "voting", icon: "🗳️", title: "التصويت" },
      { id: "backups", icon: "📦", title: "النسخ الاحتياطي" },
      { id: "premium", icon: "💎", title: "بريميوم" },
      { id: "settings", icon: "⚙️", title: "الإعدادات" },
    ],
  },
];

const quickLinks: DashboardItem[] = [
  { id: "welcome", icon: "👋", title: "الترحيب" },
  { id: "protection", icon: "🛡️", title: "الحماية" },
  { id: "moderation", icon: "🔨", title: "الإشراف" },
  { id: "tickets", icon: "🎟️", title: "التذاكر" },
  { id: "logs", icon: "📋", title: "السجلات" },
  { id: "suggestions", icon: "💡", title: "الاقتراحات" },
];

function findPage(id: PageId): DashboardItem {
  for (const group of groups) {
    const item = group.items.find((entry) => entry.id === id);
    if (item) return item;
  }

  return { id: "overview", title: "نظرة عامة", icon: "📊" };
}

function WelcomeSettings({
  guildId,
  guildName,
}: {
  guildId: string;
  guildName: string;
}) {
  const [config, setConfig] = useState<WelcomeConfig>(defaultWelcomeConfig);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const endpoint =
    `/api/guilds/${encodeURIComponent(guildId)}/modules/welcome`;

  useEffect(() => {
    let active = true;

    async function loadSettings() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(endpoint, { cache: "no-store" });
        const data = (await response.json()) as SettingsResponse;

        if (!response.ok) {
          throw new Error(data.error || "تعذر تحميل الإعدادات.");
        }

        if (active) {
          setConfig({
            ...defaultWelcomeConfig,
            ...(data.settings?.config ?? {}),
          });
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "حدث خطأ غير متوقع."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadSettings();

    return () => {
      active = false;
    };
  }, [endpoint]);

  function updateConfig(patch: Partial<WelcomeConfig>) {
    setConfig((current) => ({ ...current, ...patch }));
    setSaved(false);
  }

  async function saveSettings() {
    setSaving(true);
    setError("");
    setSaved(false);

    try {
      if (config.welcomeEnabled && !config.welcomeChannelId.trim()) {
        throw new Error("أدخل Channel ID لقناة الترحيب.");
      }

      if (config.goodbyeEnabled && !config.goodbyeChannelId.trim()) {
        throw new Error("أدخل Channel ID لقناة الخروج.");
      }

      const response = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled: config.welcomeEnabled || config.goodbyeEnabled,
          config,
        }),
      });

      const data = (await response.json()) as SettingsResponse;

      if (!response.ok) {
        throw new Error(data.error || "تعذر حفظ الإعدادات.");
      }

      setSaved(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "حدث خطأ أثناء الحفظ."
      );
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#0B1427] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60";

  function Toggle({
    enabled,
    onToggle,
  }: {
    enabled: boolean;
    onToggle: () => void;
  }) {
    return (
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={onToggle}
        className={`relative h-7 w-12 rounded-full transition ${
          enabled ? "bg-emerald-500" : "bg-slate-700"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
            enabled ? "right-1" : "left-1"
          }`}
        />
      </button>
    );
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#10182B] p-8 text-center text-slate-400">
        جاري تحميل إعدادات الترحيب...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-blue-400/20 bg-blue-400/[0.05] p-5">
        <p className="font-bold text-blue-200">إعدادات السيرفر الحالي</p>
        <p className="mt-2 text-sm text-slate-400">{guildName}</p>
        <p className="mt-1 text-xs text-slate-500">Guild ID: {guildId}</p>
      </div>

      {/* WELCOME */}
      <section className="rounded-2xl border border-white/10 bg-[#10182B] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-400/10 text-2xl">
              👋
            </div>
            <div>
              <h3 className="font-bold">رسالة الترحيب</h3>
              <p className="mt-1 text-xs text-slate-400">
                تُرسل عند دخول عضو جديد.
              </p>
            </div>
          </div>

          <Toggle
            enabled={config.welcomeEnabled}
            onToggle={() =>
              updateConfig({ welcomeEnabled: !config.welcomeEnabled })
            }
          />
        </div>

        <div className="mt-6">
          <label className="text-sm font-medium text-slate-300">
            Welcome Channel ID
          </label>
          <input
            className={inputClass}
            dir="ltr"
            placeholder="مثال: 123456789012345678"
            value={config.welcomeChannelId}
            onChange={(e) =>
              updateConfig({ welcomeChannelId: e.target.value })
            }
          />
        </div>

        <div className="mt-5">
          <label className="text-sm font-medium text-slate-300">
            رسالة الترحيب
          </label>
          <textarea
            className={inputClass}
            rows={4}
            value={config.welcomeMessage}
            onChange={(e) =>
              updateConfig({ welcomeMessage: e.target.value })
            }
            placeholder="اكتب رسالة الترحيب..."
          />
        </div>
      </section>

      {/* GOODBYE */}
      <section className="rounded-2xl border border-white/10 bg-[#10182B] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-rose-400/10 text-2xl">
              🚪
            </div>
            <div>
              <h3 className="font-bold">رسالة الخروج</h3>
              <p className="mt-1 text-xs text-slate-400">
                تُرسل عند مغادرة عضو للسيرفر.
              </p>
            </div>
          </div>

          <Toggle
            enabled={config.goodbyeEnabled}
            onToggle={() =>
              updateConfig({ goodbyeEnabled: !config.goodbyeEnabled })
            }
          />
        </div>

        <div className="mt-6">
          <label className="text-sm font-medium text-slate-300">
            Goodbye Channel ID
          </label>
          <input
            className={inputClass}
            dir="ltr"
            placeholder="مثال: 123456789012345678"
            value={config.goodbyeChannelId}
            onChange={(e) =>
              updateConfig({ goodbyeChannelId: e.target.value })
            }
          />
        </div>

        <div className="mt-5">
          <label className="text-sm font-medium text-slate-300">
            رسالة الخروج
          </label>
          <textarea
            className={inputClass}
            rows={4}
            value={config.goodbyeMessage}
            onChange={(e) =>
              updateConfig({ goodbyeMessage: e.target.value })
            }
            placeholder="اكتب رسالة الخروج..."
          />
        </div>
      </section>

      <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.05] p-4 text-xs leading-6 text-amber-200/80">
        ℹ️ أدخل Channel ID لكل قناة. هذه الخطوة تحفظ الإعدادات في Neon؛
        إرسال الرسائل فعلياً من Kite سنربطه بعد إكمال الواجهة.
      </div>

      {error && (
        <div className="rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {saved && (
        <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-300">
          ✅ تم حفظ إعدادات هذا السيرفر بنجاح.
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={saveSettings}
          disabled={saving}
          className="rounded-xl bg-blue-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "جاري الحفظ..." : "💾 حفظ الإعدادات"}
        </button>
      </div>
    </div>
  );
}

export default function GuildDashboard() {
  const params = useParams<{ guildId: string }>();
  const guildId = params.guildId;

  const [activePage, setActivePage] = useState<PageId>("overview");
  const [guild, setGuild] = useState<Guild | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadGuild() {
      try {
        const response = await fetch("/api/discord/guilds", {
          cache: "no-store",
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error("تعذر التحقق من صلاحية السيرفر.");
        }

        const found = (data.guilds ?? []).find(
          (item: Guild) => item.id === guildId
        );

        if (!found) {
          throw new Error("هذا السيرفر غير موجود ضمن السيرفرات المتاحة لحسابك.");
        }

        if (active) setGuild(found);
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "حدث خطأ غير متوقع."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadGuild();

    return () => {
      active = false;
    };
  }, [guildId]);

  const current = findPage(activePage);

  return (
    <main dir="rtl" className="min-h-screen bg-[#080D1D] text-white">
      <div className="pointer-events-none fixed -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[150px]" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-violet-600/15 blur-[150px]" />

      {loading ? (
        <div className="relative grid min-h-screen place-items-center text-blue-300">
          جاري فتح لوحة السيرفر...
        </div>
      ) : error ? (
        <div className="relative mx-auto max-w-xl p-10 text-center">
          <h1 className="text-2xl font-bold text-red-300">تعذر فتح السيرفر</h1>
          <p className="mt-4 text-slate-400">{error}</p>
          <a
            href="/dashboard/servers"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold"
          >
            العودة إلى السيرفرات
          </a>
        </div>
      ) : guild ? (
        <div className="relative flex min-h-screen">
          <aside className="hidden w-[270px] shrink-0 border-l border-white/10 bg-[#0C1224]/95 p-5 lg:block">
            <a href="/" className="mb-9 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 text-xl font-black">
                Z
              </div>
              <div>
                <p className="text-sm font-black">么 ᴢᴇɴᴏx・ɴᴇᴛ 么</p>
                <p className="mt-1 text-[9px] tracking-widest text-blue-300">
                  NEXUS CONTROL
                </p>
              </div>
            </a>

            {groups.map((group) => (
              <div key={group.title} className="mb-7">
                <p className="mb-3 px-3 text-xs font-bold text-blue-300/70">
                  {group.title}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActivePage(item.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-right text-xs transition ${
                        activePage === item.id
                          ? "border border-blue-400/20 bg-gradient-to-l from-blue-500/20 to-violet-500/10 text-white"
                          : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      <span className="text-base">{item.icon}</span>
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </aside>

          <section className="min-w-0 flex-1">
            <header className="flex min-h-[76px] flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0C1224]/80 px-5 py-4 backdrop-blur-xl md:px-8">
              <div className="flex items-center gap-3">
                {guild.iconUrl ? (
                  <img
                    src={guild.iconUrl}
                    alt=""
                    className="h-10 w-10 rounded-xl object-cover"
                  />
                ) : (
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 font-bold">
                    {guild.name.slice(0, 1)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold">{guild.name}</p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    ZENOX SERVER DASHBOARD
                  </p>
                </div>
              </div>

              <a
                href="/dashboard/servers"
                className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-slate-300 hover:bg-white/10"
              >
                تبديل السيرفر
              </a>
            </header>

            <div className="p-5 md:p-8">
              <div className="mb-8 overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#172B55] via-[#101B38] to-[#241642] p-6 md:p-9">
                <p className="text-xs font-bold tracking-widest text-cyan-300">
                  ZENOX NEXUS
                </p>
                <h1 className="mt-4 text-3xl font-black md:text-4xl">
                  {activePage === "overview"
                    ? "مرحباً بك في لوحة السيرفر"
                    : `${current.icon} ${current.title}`}
                </h1>
                <p className="mt-4 text-sm text-blue-100/60">{guild.name}</p>
              </div>

              {activePage === "overview" ? (
                <>
                  <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                      ["👥", "الأعضاء", "—"],
                      ["💬", "الرسائل", "—"],
                      ["🎟️", "التذاكر", "—"],
                      ["🛡️", "الحماية", "غير متصلة"],
                    ].map(([icon, title, value]) => (
                      <div
                        key={title}
                        className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#162747] to-[#11182A] p-5"
                      >
                        <span className="text-2xl">{icon}</span>
                        <p className="mt-4 text-xs text-slate-400">{title}</p>
                        <p className="mt-2 text-xl font-black">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-5 xl:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-[#10182B] p-6">
                      <h2 className="font-bold">الوصول السريع</h2>
                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {quickLinks.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => setActivePage(item.id)}
                            className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center transition hover:border-blue-400/40 hover:bg-blue-500/10"
                          >
                            <span className="text-2xl">{item.icon}</span>
                            <p className="mt-2 text-xs">{item.title}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#172544] to-[#17152D] p-6">
                      <h2 className="font-bold text-blue-200">
                        حالة اتصال البوت
                      </h2>
                      <p className="mt-4 text-sm leading-8 text-slate-300">
                        تم التحقق من صلاحية حسابك للوصول إلى هذا السيرفر.
                        ربط تنفيذ الأنظمة مع Kite قيد الإعداد.
                      </p>
                      <span className="mt-4 inline-flex rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-2 text-xs text-amber-300">
                        بانتظار ربط Kite
                      </span>
                    </div>
                  </div>
                </>
              ) : activePage === "welcome" ? (
                <WelcomeSettings guildId={guild.id} guildName={guild.name} />
              ) : (
                <div className="rounded-2xl border border-white/10 bg-[#10182B] p-6 md:p-8">
                  <div className="flex items-center gap-4">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-500/30 to-violet-500/30 text-2xl">
                      {current.icon}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{current.title}</h2>
                      <p className="mt-1 text-xs text-slate-400">
                        إعدادات {current.title} الخاصة بسيرفر {guild.name}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 rounded-xl border border-blue-400/20 bg-blue-400/[0.05] p-5">
                    <p className="font-bold text-blue-200">
                      هذا القسم قيد التطوير
                    </p>
                    <p className="mt-3 text-sm leading-8 text-slate-400">
                      سنربط إعدادات هذا النظام بقاعدة البيانات وبوت ZENOX.
                    </p>
                  </div>
                </div>
              )}

              <footer className="mt-10 border-t border-white/10 pt-5 text-center text-xs text-slate-500">
                么 ᴢᴇɴᴏx・ɴᴇᴛ 么 · NEXUS DASHBOARD
              </footer>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}
