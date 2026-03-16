import React from "react";

const MenuItem = ({ active, iconSrc, label, badge, iconClassName }) => (
  <div
    className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
      active
        ? "bg-gradient-to-r from-[#5f5bff] to-[#4a44e5] text-white shadow-[0_10px_24px_rgba(90,87,246,0.35)]"
        : "text-[#3b3f58] hover:bg-white"
    }`}
  >
    <span
      className={`grid h-9 w-9 place-items-center rounded-full ${
        active ? "bg-white/20" : "bg-[#eef0fb] text-[#5b54f6]"
      }`}
    >
      <img
        src={iconSrc}
        alt=""
        className={iconClassName ?? "h-4 w-4"}
      />
    </span>
    <span className="flex-1">{label}</span>
    {badge ? (
      <span className="rounded-full bg-[#e7f8ef] px-2.5 py-0.5 text-xs text-[#20a76a]">
        {badge}
      </span>
    ) : null}
  </div>
);

export default function Sidebar() {
  return (
    <aside className="flex h-full flex-col gap-7 border-r border-[#eff0f6] bg-[#fbfbfe] px-6 py-7">
      <div className="flex items-center gap-2 text-lg font-semibold text-[#2b2b48]">
        <img src="/R.webp" alt="R logo" className="h-9 w-9" />
        flex
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[2px] text-[#a1a4b5]">
          Menu
        </p>
        <div className="space-y-2">
          <MenuItem active label="Dashboard" iconSrc="/home.svg" />
          <MenuItem label="Orders" iconSrc="/orders.svg" />
          <MenuItem label="Products" iconSrc="/products.svg" />
          <MenuItem label="Analytics" iconSrc="/analytics.svg" />
          <MenuItem label="Marketing" iconSrc="/marketing.svg" />
          <MenuItem label="Messages" badge="26" iconSrc="/mensajes.svg" />
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[2px] text-[#a1a4b5]">
          Integrations
        </p>
        <div className="space-y-2">
          <MenuItem label="Jira" iconSrc="/jira.webp" iconClassName="h-5 w-5" />
          <MenuItem label="Slack" iconSrc="/slack.png" iconClassName="h-5 w-5" />
          <MenuItem
            label="Intercom"
            iconSrc="/intercom.png"
            iconClassName="h-5 w-5"
          />
        </div>
      </div>

      <div className="mt-auto">
        <MenuItem label="Logout" iconSrc="/file.svg" />
      </div>
    </aside>
  );
}
