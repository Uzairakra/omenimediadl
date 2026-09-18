"use client";

import React from "react";
import {
  YoutubeIcon,
  InstagramIcon,
  TikTokIcon,
  SpotifyIcon,
  PinterestIcon,
  SoundCloudIcon,
} from "./PlatformIcons";

interface HeroSectionProps {
  onSelectPlatformExample?: (sampleUrl: string) => void;
}

export const PLATFORMS = [
  {
    name: "YouTube",
    id: "youtube",
    icon: YoutubeIcon,
    light: "bg-red-50 border-red-200 text-red-600 hover:bg-red-100 hover:border-red-300",
    dark: "dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/20",
    glow: "hover:shadow-[0_4px_20px_rgba(239,68,68,0.25)]",
    
  },
  {
    name: "Instagram",
    id: "instagram",
    icon: InstagramIcon,
    light: "bg-pink-50 border-pink-200 text-pink-600 hover:bg-pink-100 hover:border-pink-300",
    dark: "dark:bg-pink-500/10 dark:border-pink-500/30 dark:text-pink-400 dark:hover:bg-pink-500/20",
    glow: "hover:shadow-[0_4px_20px_rgba(236,72,153,0.25)]",
  
  },
  {
    name: "TikTok",
    id: "tiktok",
    icon: TikTokIcon,
    light: "bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100 hover:border-cyan-300",
    dark: "dark:bg-cyan-500/10 dark:border-cyan-500/30 dark:text-cyan-300 dark:hover:bg-cyan-500/20",
    glow: "hover:shadow-[0_4px_20px_rgba(6,182,212,0.25)]",
    
  },
  {
    name: "Spotify",
    id: "spotify",
    icon: SpotifyIcon,
    light: "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300",
    dark: "dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-400 dark:hover:bg-emerald-500/20",
    glow: "hover:shadow-[0_4px_20px_rgba(16,185,129,0.25)]",
    
  },
  {
    name: "SoundCloud",
    id: "soundcloud",
    icon: SoundCloudIcon,
    light: "bg-orange-50 border-orange-200 text-orange-600 hover:bg-orange-100 hover:border-orange-300",
    dark: "dark:bg-orange-500/10 dark:border-orange-500/30 dark:text-orange-400 dark:hover:bg-orange-500/20",
    glow: "hover:shadow-[0_4px_20px_rgba(249,115,22,0.25)]",
    
  },
  {
    name: "Pinterest",
    id: "pinterest",
    icon: PinterestIcon,
    light: "bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100 hover:border-rose-300",
    dark: "dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-400 dark:hover:bg-rose-500/20",
    glow: "hover:shadow-[0_4px_20px_rgba(244,63,94,0.25)]",
    
  },
];

export default function HeroSection({ onSelectPlatformExample }: HeroSectionProps) {
  return (
    <section className="text-center pt-8 sm:pt-12 md:pt-16 pb-6 px-4 sm:px-6 max-w-4xl mx-auto w-full">

      {/* Eyebrow tag */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/8 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 text-xs font-semibold mb-5 sm:mb-6 shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse shrink-0" />
        <span className="truncate">Next-Gen Media Extraction Engine</span>
      </div>

      {/* Main Heading */}
      <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] sm:leading-[1.1]">
        Download Any Media{" "}
        <span className="relative inline-block whitespace-nowrap">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500">
            Instantly
          </span>
          {/* Underline accent */}
          <span className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 opacity-60" />
        </span>
      </h1>

      {/* Subtitle */}
      <p className="mt-4 sm:mt-5 text-xs sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed px-2 sm:px-0">
        Supports <span className="text-slate-700 dark:text-slate-200 font-medium">YouTube, Instagram, TikTok, Spotify, SoundCloud & Pinterest</span>
        {" "}— download videos, reels, tracks & images in up to{" "}
        <span className="text-cyan-600 dark:text-cyan-300 font-semibold">4K & 320kbps</span> with zero watermarks.
      </p>

      {/* Platform Badges */}
      <div id="platforms" className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-2 scroll-mt-24">
        <p className="w-full text-[11px] uppercase tracking-widest font-semibold text-slate-400 dark:text-slate-500 mb-1">
           platforms
        </p>
        {PLATFORMS.map((platform) => {
          const Icon = platform.icon;
          return (
            <button
              key={platform.id}
              type="button"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${platform.light} ${platform.dark} ${platform.glow}`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{platform.name}</span>
            </button>
          );
        })}
      </div>

      {/* Stats bar */}
      <div className="mt-7 sm:mt-9 inline-flex flex-wrap items-center justify-center gap-y-3 sm:gap-y-0 px-4 sm:px-6 py-3 rounded-2xl glass-panel border border-[var(--glass-border)] text-xs text-slate-500 dark:text-slate-400 divide-x divide-slate-200 dark:divide-slate-700 w-full sm:w-auto">
        <div className="flex flex-col items-center px-3 sm:px-6">
          <span className="text-sm sm:text-lg font-extrabold font-heading text-slate-900 dark:text-white">6+</span>
          <span className="text-[10px] sm:text-xs">Platforms</span>
        </div>
        <div className="flex flex-col items-center px-3 sm:px-6">
          <span className="text-sm sm:text-lg font-extrabold font-heading text-slate-900 dark:text-white">4K</span>
          <span className="text-[10px] sm:text-xs">Max Quality</span>
        </div>
        <div className="flex flex-col items-center px-3 sm:px-6">
          <span className="text-sm sm:text-lg font-extrabold font-heading text-slate-900 dark:text-white">0</span>
          <span className="text-[10px] sm:text-xs">Ads & Trackers</span>
        </div>
        <div className="flex flex-col items-center px-3 sm:px-6">
          <span className="text-sm sm:text-lg font-extrabold font-heading text-cyan-600 dark:text-cyan-400">Free</span>
          <span className="text-[10px] sm:text-xs">Forever</span>
        </div>
      </div>
    </section>
  );
}