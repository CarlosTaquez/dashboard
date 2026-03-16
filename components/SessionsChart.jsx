import React from "react";

export default function SessionsChart() {
  return (
    <div className="rounded-3xl border border-[#eff0f6] bg-white p-5 shadow-[0_14px_24px_rgba(35,35,74,0.08)]">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[#303052]">
            Online Store Sessions
          </h3>
          <p className="text-xs text-[#9aa0b5]">Visitors</p>
        </div>
        <button className="rounded-full bg-[#f2f3ff] px-4 py-1 text-xs font-medium text-[#5b54f6]">
          View Report
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-3xl font-semibold text-[#2d2d4f]">68</p>
        </div>
        <p className="text-xs font-semibold text-[#2dc57b]">? 15.6%</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs font-semibold text-[#303052]">Sessions Over Time</p>
        <div className="flex items-center gap-2 rounded-full border border-[#ececf4] bg-white px-3 py-1 text-xs text-[#7c81a1]">
          <svg viewBox="0 0 24 24" width="14" height="14">
            <path
              d="M7 4v2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2V4h-2v2H9V4H7Zm12 6H5v8h14v-8Z"
              fill="#7c81a1"
            />
          </svg>
          February
        </div>
      </div>

      <div className="mt-3">
        <svg viewBox="0 0 320 120" width="100%" height="120">
          <path
            d="M10 90 C40 40, 70 40, 100 70 S160 90, 190 60 250 20, 310 30"
            fill="none"
            stroke="#5b54f6"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M10 90 C40 40, 70 40, 100 70 S160 90, 190 60 250 20, 310 30 L310 120 L10 120 Z"
            fill="rgba(91, 84, 246, 0.1)"
          />
        </svg>
        <div className="mt-3 grid grid-cols-5 items-center gap-2 text-center text-xs text-[#9aa0b5]">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-[#5b54f6] text-white">
            21
          </div>
          <div>22</div>
          <div>23</div>
          <div>24</div>
          <div>25</div>
        </div>
      </div>
    </div>
  );
}
