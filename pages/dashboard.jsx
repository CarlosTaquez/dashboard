import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCards from "../components/StatsCards";
import SessionsChart from "../components/SessionsChart";
import PromoCard from "../components/PromoCard";
import ConversionChart from "../components/ConversionChart";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#f3f5fb] p-8">
      <div className="mx-auto grid w-full max-w-[1200px] overflow-hidden rounded-[28px] bg-white shadow-[0_20px_60px_rgba(35,35,74,0.12)] lg:grid-cols-[250px_1fr]">
        <Sidebar />
        <main className="bg-[#f6f7fd] p-7">
          <Navbar />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-[#2b2b48]">Dashboard</h2>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-[#ececf4] bg-white px-3 py-2 text-xs text-[#7c81a1]">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path
                    d="M7 4v2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2V4h-2v2H9V4H7Zm12 6H5v8h14v-8Z"
                    fill="#7c81a1"
                  />
                </svg>
                This Month
                <svg viewBox="0 0 24 24" width="14" height="14">
                  <path d="m6 9 6 6 6-6" fill="none" stroke="#7c81a1" />
                </svg>
              </div>
              <button className="inline-flex items-center gap-2 rounded-xl bg-[#2dc57b] px-4 py-2 text-xs font-semibold text-white shadow-[0_14px_22px_rgba(45,197,123,0.35)]">
                <svg viewBox="0 0 24 24" width="14" height="14">
                  <path d="M12 3 4 9h4v8h8V9h4l-8-6Z" fill="currentColor" />
                </svg>
                Download Report
              </button>
            </div>
          </div>

          <div className="mt-4">
            <StatsCards />
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <SessionsChart />
            <div className="flex flex-col gap-4">
              <PromoCard />
              <ConversionChart />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
