import React from "react";

export default function ConversionChart() {
  return (
    <div className="rounded-3xl border border-[#eff0f6] bg-white p-5 shadow-[0_14px_24px_rgba(35,35,74,0.08)]">
      <h3 className="text-sm font-semibold text-[#303052]">Conversion</h3>
      <div className="mt-4 flex flex-col items-center gap-2">
        <svg viewBox="0 0 200 110" className="h-[110px] w-[200px]">
          <path
            d="M20 100 A80 80 0 0 1 180 100"
            stroke="#e9ebf8"
            strokeWidth="18"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M20 100 A80 80 0 0 1 150 45"
            stroke="#5b54f6"
            strokeWidth="18"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
        <div className="text-xl font-semibold text-[#2d2d4f]">58,19%</div>
        <div className="text-xs font-semibold text-[#2dc57b]">? 3.5%</div>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-[#9aa0b5]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#5b54f6]" />
          Income <span className="text-[#303052]">$542,317</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#cfd3ff]" />
          Expenses <span className="text-[#303052]">$497,456</span>
        </div>
      </div>
    </div>
  );
}
