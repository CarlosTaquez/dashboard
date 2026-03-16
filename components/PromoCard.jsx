import React from "react";

export default function PromoCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5f5bff] to-[#4a44e5] p-6 text-white shadow-[0_16px_28px_rgba(72,68,229,0.35)]">
      <h3 className="text-base font-semibold">Need More Stats?</h3>
      <p className="mt-1 text-xs text-white/80">
        Upgrade to pro for added benefits.
      </p>
      <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2bd087] px-4 py-2 text-xs font-semibold text-white shadow-[0_12px_20px_rgba(43,208,135,0.35)]">
        Go Pro Now
      </button>
      <div className="pointer-events-none absolute right-4 top-4 h-24 w-24 rounded-[28px] bg-white/15" />
      <div className="pointer-events-none absolute bottom-2 right-8 h-6 w-6 rounded-full bg-white/20" />
      <div className="pointer-events-none absolute bottom-6 right-2 h-3 w-3 rounded-full bg-white/30" />
    </div>
  );
}
