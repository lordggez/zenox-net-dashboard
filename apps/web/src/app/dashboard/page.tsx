
"use client";

import { useState } from "react";

const modules = [
  { id: "welcome", icon: "✉", name: "Welcome Messages", desc: "Welcome new members to your server.", color: "text-yellow-400", bg: "bg-yellow-400/10" },
  { id: "tickets", icon: "◉", name: "Ticket System", desc: "Create a support system for your members.", color: "text-purple-400", bg: "bg-purple-400/10" },
  { id: "moderation", icon: "⚒", name: "Moderation", desc: "Manage bans, warnings and timeouts.", color: "text-red-400", bg: "bg-red-400/10" },
  { id: "autorole", icon: "♟", name: "Auto Role", desc: "Automatically assign roles to members.", color: "text-blue-400", bg: "bg-blue-400/10" },
  { id: "logs", icon: "☷", name: "Server Logs", desc: "Track important server activity.", color: "text-green-400", bg: "bg-green-400/10" },
  { id: "suggestions", icon: "✦", name: "Suggestions", desc: "Let members share their ideas.", color: "text-pink-400", bg: "bg-pink-400/10" },
  { id: "stats", icon: "▥", name: "Server Statistics", desc: "View your community statistics.", color: "text-cyan-400", bg: "bg-cyan-400/10" },
  { id: "commands", icon: "⌘", name: "Commands", desc: "Configure available bot commands.", color: "text-orange-400", bg: "bg-orange-400/10" },
];

export default function HomePage() {
  const [activePage, setActivePage] = useState("Overview");
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});
  const [message, setMessage] = useState("");

  const selected = modules.find((item) => item.id === activePage);

  function toggleModule(id: string) {
    setEnabled((current) => ({ ...current, [id]: !current[id] }));
  }

  return (
    <main className="min-h-screen bg-[#111113] text-[#eeeeee] md:flex">

      {/* SIDEBAR */}
      <aside className="border-b border-[#29292d] bg-[#171719] p-5 md:fixed md:inset-y-0 md:w-[245px] md:border-b-0 md:border-r">

        <div className="mb-10 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#5865f2] text-xl font-bold">
            么
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-wide">么 ᴢᴇɴᴏx・ɴᴇᴛ 么</h2>
            <p className="mt-1 text-[9px] tracking-[2px] text-gray-500">BOT DASHBOARD</p>
          </div>
        </div>

        <p className="mb-3 text-[10px] font-bold tracking-widest text-gray-500">GENERAL</p>

        <button
          onClick={() => setActivePage("Overview")}
          className={`mb-2 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm ${
            activePage === "Overview" ? "bg-[#292b35] text-white" : "text-gray-400 hover:bg-[#222226]"
          }`}
        >
          <span>⌂</span> Overview
        </button>

        <button
          onClick={() => setActivePage("Modules")}
          className={`mb-7 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm ${
            activePage === "Modules" ? "bg-[#292b35] text-white" : "text-gray-400 hover:bg-[#222226]"
          }`}
        >
          <span>▦</span> Modules
        </button>

        <p className="mb-3 text-[10px] font-bold tracking-widest text-gray-500">SERVER MODULES</p>

        <div className="space-y-1">
          {modules.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs ${
                activePage === item.id ? "bg-[#292b35] text-white" : "text-gray-400 hover:bg-[#222226]"
              }`}
            >
              <span className={item.color}>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-[#303036] bg-[#202024] p-4">
          <p className="text-xs font-semibold">Bot Status</p>
          <p className="mt-3 flex items-center gap-2 text-xs text-gray-400">
            <span className="h-2 w-2 rounded-full bg-gray-500" />
            Waiting for connection
          </p>
        </div>

        <div className="mt-5 text-[10px] text-gray-600">
          么 ᴢᴇɴᴏx・ɴᴇᴛ 么
        </div>
      </aside>

      {/* MAIN */}
      <section className="min-w-0 flex-1 md:ml-[245px]">

        {/* TOPBAR */}
        <header className="flex h-[68px] items-center justify-between border-b border-[#29292d] bg-[#171719] px-5 md:px-8">
          <p className="text-xs text-gray-400">
            Dashboard <span className="mx-2 text-gray-600">/</span>
            <span className="text-white">{selected?.name ?? activePage}</span>
          </p>

          <div className="flex items-center gap-4">
            <span className="rounded-md border border-[#303036] bg-[#222226] px-3 py-2 text-[10px] text-gray-400">
              Preview Mode
            </span>
            <div className="grid h-8 w-8 place-items-center rounded-full bg-[#5865f2] text-xs font-bold">
              Z
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8">

          {/* OVERVIEW */}
          {activePage === "Overview" && (
            <>
              <div className="mb-7">
                <p className="mb-2 text-[10px] font-bold tracking-[2px] text-[#8794ff]">
                  CONTROL PANEL
                </p>
                <h1 className="text-2xl font-bold md:text-3xl">
                  Welcome to <span className="text-[#8794ff]">ZENOX</span>
                </h1>
                <p className="mt-2 text-xs text-gray-400">
                  Manage your Discord server and bot features.
                </p>
              </div>

              {/* STATS */}
              <div className="mb-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Connected Servers", "—"],
                  ["Active Modules", `${modules.filter((m) => enabled[m.id]).length} / ${modules.length}`],
                  ["Bot Status", "Offline"],
                  ["Dashboard", "Preview"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-[#303036] bg-[#1b1b1e] p-5">
                    <p className="text-xs text-gray-400">{label}</p>
                    <h2 className="mt-5 text-xl font-bold">{value}</h2>
                  </div>
                ))}
              </div>

              {/* MODULE GRID */}
              <div className="rounded-xl border border-[#303036] bg-[#19191c] p-5 md:p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold">Server Modules</h2>
                    <p className="mt-1 text-[11px] text-gray-500">
                      Manage your bot features.
                    </p>
                  </div>
                  <span className="rounded-md bg-[#292b35] px-3 py-2 text-[9px] text-gray-300">
                    {modules.length} MODULES
                  </span>
                </div>

                <div className="grid gap-3 lg:grid-cols-2">
                  {modules.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-lg border border-[#29292e] bg-[#202024] p-4 transition hover:border-[#484b5d]"
                    >
                      <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-xl ${item.bg} ${item.color}`}>
                        {item.icon}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-xs font-bold">{item.name}</h3>
                        <p className="mt-1 text-[10px] leading-5 text-gray-500">
                          {item.desc}
                        </p>
                        <button
                          onClick={() => setActivePage(item.id)}
                          className="mt-2 rounded-md bg-[#5865f2] px-3 py-1.5 text-[10px] font-semibold text-white hover:bg-[#6d78ff]"
                        >
                          Settings
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={`Toggle ${item.name}`}
                        aria-pressed={!!enabled[item.id]}
                        onClick={() => toggleModule(item.id)}
                        className={`relative h-5 w-9 shrink-0 rounded-full transition ${
                          enabled[item.id] ? "bg-[#5865f2]" : "bg-[#414149]"
                        }`}
                      >
                        <span
                          className={`absolute top-[3px] h-[14px] w-[14px] rounded-full bg-white transition-all ${
                            enabled[item.id] ? "left-[21px]" : "left-[3px]"
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* MODULE SETTINGS */}
          {selected && (
            <div className="rounded-xl border border-[#303036] bg-[#19191c] p-6">
              <p className="text-[10px] font-bold tracking-widest text-[#8794ff]">MODULE SETTINGS</p>
              <div className="mt-4 flex items-center gap-4">
                <div className={`grid h-14 w-14 place-items-center rounded-xl text-2xl ${selected.bg} ${selected.color}`}>
                  {selected.icon}
                </div>
                <div>
                  <h1 className="text-xl font-bold">{selected.name}</h1>
                  <p className="mt-1 text-xs text-gray-500">{selected.desc}</p>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between rounded-lg border border-[#303036] bg-[#202024] p-5">
                <div>
                  <h3 className="text-xs font-bold">Enable Module</h3>
                  <p className="mt-1 text-[10px] text-gray-500">Turn this feature on or off.</p>
                </div>

                <button
                  type="button"
                  aria-pressed={!!enabled[selected.id]}
                  onClick={() => toggleModule(selected.id)}
                  className={`relative h-5 w-9 rounded-full transition ${enabled[selected.id] ? "bg-[#5865f2]" : "bg-[#414149]"}`}
                >
                  <span className={`absolute top-[3px] h-[14px] w-[14px] rounded-full bg-white transition-all ${enabled[selected.id] ? "left-[21px]" : "left-[3px]"}`} />
                </button>
              </div>

              <p className="mt-6 text-[11px] text-amber-300">
                Preview only — Discord settings and database saving are not connected yet.
              </p>

              <button
                onClick={() => setActivePage("Overview")}
                className="mt-6 rounded-md border border-[#393941] px-4 py-2 text-xs text-gray-300 hover:bg-[#25252a]"
              >
                ← Back to Overview
              </button>
            </div>
          )}

          {activePage === "Modules" && (
            <div>
              <h1 className="mb-2 text-2xl font-bold">All Modules</h1>
              <p className="mb-6 text-xs text-gray-500">Manage every feature of your bot.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {modules.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className="rounded-lg border border-[#303036] bg-[#1b1b1e] p-5 text-left hover:border-[#5865f2]"
                  >
                    <span className={item.color}>{item.icon}</span>
                    <h3 className="mt-3 text-sm font-bold">{item.name}</h3>
                    <p className="mt-2 text-xs text-gray-500">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          <footer className="mt-10 flex justify-between border-t border-[#29292d] pt-5 text-[10px] text-gray-600">
            <span>么 ᴢᴇɴᴏx・ɴᴇᴛ 么</span>
            <span>Official Bot Dashboard</span>
          </footer>

          {message && (
            <div className="mt-4 rounded-lg border border-[#414149] bg-[#202024] p-3 text-xs text-gray-300">
              {message}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
