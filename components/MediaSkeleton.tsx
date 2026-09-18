"use client";

import React from "react";
import { Loader2 } from "lucide-react";

export default function MediaSkeleton() {
  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4 mt-6">
      <div className="glass-panel rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[var(--glass-border)] shadow-lg relative overflow-hidden">

        {/* Top loading bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-pulse" />

        {/* Analyzing pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/8 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 text-xs font-medium">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>fetching media streams and qualities…</span>
          </div>
        </div>

        {/* Thumbnail skeleton — centered */}
        <div className="flex justify-center mb-5">
          <div className="w-48 sm:w-64 h-28 sm:h-36 rounded-2xl shimmer-wave border border-slate-200 dark:border-white/[0.06]" />
        </div>

        {/* Title skeleton */}
        <div className="flex flex-col items-center gap-2 mb-3">
          <div className="h-5 sm:h-6 w-3/4 rounded-lg shimmer-wave" />
          <div className="h-4 w-1/2 rounded-md shimmer-wave" />
        </div>

        {/* Author • Duration skeleton */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-4 w-24 rounded-full shimmer-wave" />
          <span className="text-slate-200 dark:text-white/10">•</span>
          <div className="h-4 w-16 rounded-full shimmer-wave" />
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent mb-5" />

        {/* Table skeleton */}
        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-white/[0.06]">
          {/* Header */}
          <div className="flex items-center gap-4 px-4 py-2.5 bg-slate-100/60 dark:bg-white/[0.02] border-b border-slate-200 dark:border-white/[0.06]">
            <div className="h-3 w-14 rounded shimmer-wave" />
            <div className="h-3 w-20 rounded shimmer-wave" />
            <div className="h-3 w-16 rounded shimmer-wave ml-auto" />
          </div>

          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-4 py-3.5 border-b border-slate-100 dark:border-white/[0.04] last:border-0"
            >
              <div className="h-6 w-12 rounded-lg shimmer-wave" />
              <div className="h-4 w-16 sm:w-24 rounded shimmer-wave" />
              <div className="ml-auto h-8 w-24 rounded-xl shimmer-wave bg-cyan-100/60 dark:bg-cyan-500/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
