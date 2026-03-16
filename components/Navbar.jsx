import React from "react";

export default function Navbar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex w-full max-w-[430px] items-center gap-3 rounded-2xl border border-[#ececf4] bg-white px-4 py-2">
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path
            d="M10.5 4a6.5 6.5 0 1 0 4.2 11.5l4.4 4.4 1.4-1.4-4.4-4.4A6.5 6.5 0 0 0 10.5 4Z"
            fill="#9aa0b5"
          />
        </svg>
        <input
          placeholder="Search"
          className="w-full bg-transparent text-sm text-[#5b5b77] outline-none placeholder:text-[#a0a4b8]"
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          className="grid h-10 w-10 place-items-center rounded-xl border border-[#ececf4] bg-white text-[#7b7f97]"
          aria-label="Notifications"
        >
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path
              d="M12 4a5 5 0 0 0-5 5v3l-2 3h14l-2-3V9a5 5 0 0 0-5-5Zm0 16a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Z"
              fill="currentColor"
            />
          </svg>
        </button>
        <div className="flex items-center gap-3 rounded-2xl border border-[#ececf4] bg-white px-3 py-2">
          <div>
            <p className="text-xs text-[#a0a4b8]">Your Balance</p>
            <p className="text-sm font-semibold text-[#2b2b48]">$5.456</p>
          </div>
          <div className="h-9 w-9 rounded-2xl bg-[#ff9f68]" />
          <div>
            <p className="text-xs text-[#a0a4b8]">Hi,</p>
            <p className="text-sm font-semibold text-[#2b2b48]">Lay</p>
          </div>
        </div>
      </div>
    </div>
  );
}
