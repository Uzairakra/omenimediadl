"use client";

import React, { useState } from "react";
import { Download, RefreshCw, Film, Music, Sparkles, CheckCircle2 } from "lucide-react";
import { UnifiedResponse, MediaItem } from "../types/media";

interface MediaResultCardProps {
  data: UnifiedResponse;
  onReset?: () => void;
}

type FilterType = "all" | "video" | "audio";

export default function MediaResultCard({ data, onReset }: MediaResultCardProps) {
  const [filter, setFilter] = useState<FilterType>("all");

  const metadata = data.metadata || {};
  const medias = data.medias || [];
  const platform = (data.platform || "media").toLowerCase();

  const isAudioItem = (item: MediaItem) => {
    const fmt = (item.format || "").toLowerCase();
    const qty = (item.quality || "").toLowerCase();
    return fmt.includes("mp3") || fmt.includes("m4a") || fmt.includes("flac") || qty.includes("audio") || qty.includes("kbps");
  };

  const filteredMedias = medias.filter((item) => {
    if (filter === "video") return !isAudioItem(item);
    if (filter === "audio") return isAudioItem(item);
    return true;
  });

  const videoCount = medias.filter((i) => !isAudioItem(i)).length;
  const audioCount = medias.filter(isAudioItem).length;

  // Platform-specific accent colors
  const platformAccents: Record<string, { border: string; glow: string; badge: string }> = {
    youtube:   { border: "border-red-400/20 dark:border-red-500/20",   glow: "shadow-[0_0_50px_-10px_rgba(239,68,68,0.15)] dark:shadow-[0_0_50px_-10px_rgba(239,68,68,0.2)]",   badge: "bg-red-50 text-red-600 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/25" },
    instagram: { border: "border-pink-400/20 dark:border-pink-500/20", glow: "shadow-[0_0_50px_-10px_rgba(236,72,153,0.15)] dark:shadow-[0_0_50px_-10px_rgba(236,72,153,0.2)]", badge: "bg-pink-50 text-pink-600 border-pink-200 dark:bg-pink-500/10 dark:text-pink-400 dark:border-pink-500/25" },
    tiktok:    { border: "border-cyan-400/20 dark:border-cyan-500/20", glow: "shadow-[0_0_50px_-10px_rgba(6,182,212,0.15)] dark:shadow-[0_0_50px_-10px_rgba(6,182,212,0.2)]",   badge: "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/25" },
    spotify:   { border: "border-emerald-400/20 dark:border-emerald-500/20", glow: "shadow-[0_0_50px_-10px_rgba(16,185,129,0.15)] dark:shadow-[0_0_50px_-10px_rgba(16,185,129,0.2)]", badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/25" },
    pinterest: { border: "border-rose-400/20 dark:border-rose-500/20", glow: "shadow-[0_0_50px_-10px_rgba(244,63,94,0.15)] dark:shadow-[0_0_50px_-10px_rgba(244,63,94,0.2)]",   badge: "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/25" },
    soundcloud:{ border: "border-orange-400/20 dark:border-orange-500/20", glow: "shadow-[0_0_50px_-10px_rgba(249,115,22,0.15)] dark:shadow-[0_0_50px_-10px_rgba(249,115,22,0.2)]", badge: "bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/25" },
  };
  const accent = platformAccents[platform] || platformAccents["youtube"];

  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4 mt-6">
      <div className={`glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-7 transition-all duration-500 ${accent.border} ${accent.glow} relative overflow-hidden`}>

        {/* Top reflection line */}
        <div className="absolute top-0 left-[5%] right-[5%] h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent pointer-events-none" />

        {/* ── HEADER ROW: Platform badge + Reset ── */}
        <div className="flex items-center justify-between mb-5">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold capitalize ${accent.badge}`}>
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{platform} · Ready</span>
          </div>

          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-700 dark:hover:text-white px-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-white/10"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>New Link</span>
            </button>
          )}
        </div>

        {/* ── MEDIA INFO: Thumbnail + Title + Author/Duration ── */}
        <div className="flex flex-col items-center text-center gap-3 sm:gap-4 pb-6">

          {/* Thumbnail */}
          <div className="relative group">
            {/* Ambient glow behind thumbnail */}
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 blur-2xl opacity-60 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />
            <div className="relative w-44 sm:w-64 h-28 sm:h-40 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xl bg-slate-100 dark:bg-slate-800 shrink-0">
              {metadata.thumbnail ? (
                <img
                  src={metadata.thumbnail}
                  alt={metadata.title || "Thumbnail"}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop";
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  <Film className="w-10 h-10 opacity-40" />
                </div>
              )}
            </div>
          </div>

          {/* Title */}
          <h2 className="font-heading font-bold text-lg sm:text-xl md:text-2xl text-slate-900 dark:text-white leading-snug line-clamp-2 max-w-xl px-2">
            {metadata.title || "Media Stream File"}
          </h2>

          {/* Author • Duration */}
          <div className="flex items-center justify-center gap-2.5 flex-wrap text-sm">
            <span className="font-semibold text-cyan-600 dark:text-cyan-400">
              {metadata.author || "Unknown Creator"}
            </span>
            {metadata.duration && (
              <>
                <span className="text-slate-300 dark:text-white/20">•</span>
                <span className="px-2.5 py-0.5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 text-xs font-mono font-medium">
                  {metadata.duration}
                </span>
              </>
            )}
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent mb-4" />

        {/* ── FILTER TABS ── */}
        {medias.length > 1 && (
          <div className="flex items-center justify-between mb-3 px-0.5">
            <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              {filteredMedias.length} format{filteredMedias.length !== 1 ? "s" : ""} available
            </span>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
              {(
                [
                  { key: "all", label: "All" },
                  ...(videoCount > 0 ? [{ key: "video", label: `Video (${videoCount})` }] : []),
                  ...(audioCount > 0 ? [{ key: "audio", label: `Audio (${audioCount})` }] : []),
                ] as { key: FilterType; label: string }[]
              ).map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    filter === key
                      ? "bg-white dark:bg-cyan-500 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── FORMATS TABLE ── */}
        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-white/[0.08]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-white/[0.02] border-b border-slate-200 dark:border-white/[0.08] text-[11px] sm:text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-3 sm:px-5">Format</th>
                <th className="py-3 px-3 sm:px-5 text-center">Quality</th>
                <th className="py-3 px-3 sm:px-5 text-right">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/[0.04]">
              {filteredMedias.length > 0 ? (
                filteredMedias.map((item: MediaItem, idx: number) => {
                  const audio = isAudioItem(item);
                  return (
                    <tr
                      key={idx}
                      className="hover:bg-slate-50/80 dark:hover:bg-cyan-500/[0.04] transition-colors group"
                    >
                      {/* Format badge */}
                      <td className="py-3 px-3 sm:px-5 text-left">
                        <span
                          className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider border ${
                            audio
                              ? "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/25"
                              : "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/25"
                          }`}
                        >
                          
                          {item.format?.toUpperCase() || "MP4"}
                        </span>
                      </td>

                      {/* Quality */}
                      <td className="py-3 px-3 sm:px-5 ">
                        <div className="flex items-center  justify-center">
                          <span className="font-semibold text-slate-800 dark:text-white text-xs sm:text-sm ">
                            {item.quality || "HD"}
                          </span>
                          {item.size && (
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-white/[0.04] px-1.5 py-0.5 rounded-md border border-slate-200 dark:border-white/[0.06]">
                              {item.size}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Download button */}
                      <td className="py-3 px-3 sm:px-5 text-right">
                        <a
                          href={item.url || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 neon-glow-btn active:scale-95 cursor-pointer shadow-md shadow-cyan-500/20"
                        >
                          <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          <span>Download</span>
                        </a>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-slate-400 dark:text-slate-500 text-sm">
                    No formats match the selected filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
