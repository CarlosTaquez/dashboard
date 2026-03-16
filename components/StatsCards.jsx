import React from "react";

const StatCard = ({ title, value, trend, trendUp, icon }) => (
  <div className="flex items-center gap-3 rounded-2xl border border-[#eff0f6] bg-white px-4 py-4 shadow-[0_12px_20px_rgba(35,35,74,0.08)]">
    <div className="grid h-10 w-10 place-items-center rounded-full bg-[#ecebff] text-[#5b54f6]">
      {icon}
    </div>
    <div>
      <p className="text-xs text-[#9aa0b5]">{title}</p>
      <div className="flex items-center gap-2">
        <span className="text-xl font-semibold text-[#2d2d4f]">{value}</span>
        <span
          className={`text-xs font-semibold ${
            trendUp ? "text-[#2dc57b]" : "text-[#f15b5b]"
          }`}
        >
          {trendUp ? "?" : "?"} {trend}
        </span>
      </div>
    </div>
  </div>
);

export default function StatsCards() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <StatCard
        title="Total Sales"
        value="263k"
        trend="15.6%"
        trendUp
        icon={
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M6 6h12v12H6V6Zm-2 2h2v8H4V8Zm14 0h2v8h-2V8Z" fill="currentColor" />
          </svg>
        }
      />
      <StatCard
        title="Total Visitors"
        value="35k"
        trend="6.2%"
        icon={
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path
              d="M12 4a5 5 0 0 1 5 5v2h2v7H5v-7h2V9a5 5 0 0 1 5-5Z"
              fill="currentColor"
            />
          </svg>
        }
      />
      <StatCard
        title="Total Orders"
        value="165k"
        trend="3.5%"
        trendUp
        icon={
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M6 7h12v12H6V7Zm2-4h8v2H8V3Z" fill="currentColor" />
          </svg>
        }
      />
    </div>
  );
}
