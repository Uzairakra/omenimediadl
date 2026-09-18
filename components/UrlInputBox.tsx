"use client";

import React, { useState, useEffect } from "react";
import { Link2, ArrowRight, Clipboard, X, Sparkles } from "lucide-react";
import { PlatformType } from "../types/media";
import {
  YoutubeIcon,
  InstagramIcon,
  TikTokIcon,
  SpotifyIcon,
  PinterestIcon,
  SoundCloudIcon,
} from "./PlatformIcons";
import ErrorMessage from "./ErrorMessage";

interface UrlInputBoxProps {
  url: string;
  setUrl: (url: string) => void;
  loading: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

type DetectedPlatform = {
  platform: PlatformType;
  label: string;
  lightBadge: string;
  darkBadge: string;
  icon: React.ComponentType<{ className?: string }>;
} | null;

export function detectPlatformFromUrl(inputUrl: string): DetectedPlatform {
  const t = inputUrl.trim();
  if (!t) return null;

  // YouTube (Handles youtube.com, youtu.be, m.youtube.com, etc.)
  if (/^(https?:\/\/)?(www\.|m\.)?(youtube\.com|youtu\.be)\/.+$/i.test(t))
    return { platform: "youtube", label: "YouTube", lightBadge: "bg-red-50 border-red-200 text-red-600", darkBadge: "dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-400", icon: YoutubeIcon };

  // Spotify (Handles open.spotify.com and spotify.link short links)
  if (/^(https?:\/\/)?(www\.|open\.)?spotify\.com\/.+$/i.test(t) || /^(https?:\/\/)?spotify\.link\/.+$/i.test(t))
    return { platform: "spotify", label: "Spotify", lightBadge: "bg-emerald-50 border-emerald-200 text-emerald-700", darkBadge: "dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-400", icon: SpotifyIcon };

  // Instagram (Handles instagram.com and m.instagram.com)
  if (/^(https?:\/\/)?(www\.|m\.)?instagram\.com\/.+$/i.test(t))
    return { platform: "instagram", label: "Instagram", lightBadge: "bg-pink-50 border-pink-200 text-pink-600", darkBadge: "dark:bg-pink-500/10 dark:border-pink-500/30 dark:text-pink-400", icon: InstagramIcon };

  // TikTok (Handles tiktok.com, vm.tiktok.com, vt.tiktok.com, and mobile links)
  if (/^(https?:\/\/)?(www\.|m\.)?(tiktok\.com|vm\.tiktok\.com|vt\.tiktok\.com)\/.+$/i.test(t))
    return { platform: "tiktok", label: "TikTok", lightBadge: "bg-cyan-50 border-cyan-200 text-cyan-700", darkBadge: "dark:bg-cyan-500/10 dark:border-cyan-500/30 dark:text-cyan-400", icon: TikTokIcon };

  // Pinterest (Handles pinterest regional extensions and pin.it)
  if (/^(https?:\/\/)?(www\.)?(pinterest\.[a-z.]+|pin\.it)\/.+$/i.test(t))
    return { platform: "pinterest", label: "Pinterest", lightBadge: "bg-rose-50 border-rose-200 text-rose-600", darkBadge: "dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-400", icon: PinterestIcon };

  // SoundCloud (Handles soundcloud.com and snd.sc)
  if (/^(https?:\/\/)?(www\.)?(soundcloud\.com|snd\.sc)\/.+$/i.test(t))
    return { platform: "soundcloud", label: "SoundCloud", lightBadge: "bg-orange-50 border-orange-200 text-orange-600", darkBadge: "dark:bg-orange-500/10 dark:border-orange-500/30 dark:text-orange-400", icon: SoundCloudIcon };

  return null;
}

export default function UrlInputBox({ url, setUrl, loading, onSubmit }: UrlInputBoxProps) {
  const [detected, setDetected] = useState<DetectedPlatform>(null);
  const [focused, setFocused] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setDetected(detectPlatformFromUrl(url));
    if (url.trim()) {
      setErrorMsg(null);
    }
  }, [url]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setUrl(text.trim());
    } catch {}
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    // Check if URL is valid/detected before calling parent's onSubmit
    const currentDetected = detectPlatformFromUrl(url);
    if (!currentDetected) {
      setErrorMsg("Please enter a valid URL from a supported platform.");
      return;
    }

    setErrorMsg(null);
    onSubmit(e);
  };

  const DetectedIcon = detected?.icon;

  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4">
      <form onSubmit={handleSubmit} className="relative">
        {/* Ambient Glow */}
        <div
          className={`absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-indigo-500/15 to-purple-500/15 blur-2xl transition-opacity duration-500 pointer-events-none ${
            focused ? "opacity-100" : "opacity-40"
          }`}
        />

        {/* Outer Glass Card */}
        <div
          className={`relative glass-panel rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 transition-all duration-300 ${
            focused
              ? "border-cyan-400/50 dark:border-cyan-500/40 shadow-[0_0_0_3px_rgba(6,182,212,0.12)]"
              : "border-[var(--glass-border)]"
          }`}
        >
          {/* Main flex row/column */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">

            {/* Input & embedded action controls */}
            <div className="relative flex-1 flex items-center min-w-0 bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] rounded-xl sm:rounded-2xl px-3 py-1">
              
              {/* Link icon */}
              <div className="mr-2.5 text-cyan-500 dark:text-cyan-400 shrink-0">
                <Link2 className="w-4 h-4 sm:w-5 sm:h-5 opacity-80" />
              </div>

              {/* Text input */}
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Paste video, reel, song, or pin link..."
                disabled={loading}
                className="w-full py-2 sm:py-2.5 bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 text-xs sm:text-sm font-normal focus:outline-none disabled:opacity-60 min-w-0"
              />

              {/* Inside Input Action: Detected chip, Clear or Paste */}
              <div className="flex items-center gap-1.5 ml-2 shrink-0">
                {/* Platform Badge (desktop only to save mobile space) */}
                {detected && DetectedIcon && (
                  <div
                    className={`hidden lg:flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-semibold shrink-0 ${detected.lightBadge} ${detected.darkBadge}`}
                  >
                    <DetectedIcon className="w-3 h-3" />
                    <span>{detected.label}</span>
                  </div>
                )}

                {/* Clear (X) button when URL exists */}
                {url ? (
                  <button
                    type="button"
                    onClick={() => {
                      setUrl("");
                      setErrorMsg(null);
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/10 transition cursor-pointer"
                    title="Clear input"
                  >
                    <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                ) : (
                  /* Paste button when empty */
                  <button
                    type="button"
                    onClick={handlePaste}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border text-cyan-600 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200 dark:border-cyan-500/25 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 transition cursor-pointer shrink-0"
                  >
                    <Clipboard className="w-3 h-3" />
                    <span>Paste</span>
                  </button>
                )}
              </div>
            </div>

            {/* Submit / Download Action Button */}
            <button
              type="submit"
              disabled={loading || !url.trim()}
              className="w-full sm:w-auto px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm tracking-wide text-white bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 neon-glow-btn flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none cursor-pointer shrink-0 active:scale-95 shadow-md shadow-cyan-500/20"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Fetching...</span>
                </>
              ) : (
                <span>Download</span>
              )}
            </button>
          </div>
          
          {/* Sub-bar for Detected Platform (Mobile & Tablet) */}
          {detected && DetectedIcon && (
            <div className="lg:hidden mt-2.5 pt-2 px-1 flex items-center justify-between border-t border-slate-200/60 dark:border-white/[0.06] text-xs">
              <span className="text-slate-500 dark:text-slate-400 text-[11px] font-medium">
                Detected Platform:
              </span>
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border text-[11px] font-semibold ${detected.lightBadge} ${detected.darkBadge}`}
              >
                <DetectedIcon className="w-3 h-3" />
                <span>{detected.label}</span>
              </div>
            </div>
          )}
        </div>

        {/* Error message shown if invalid URL is submitted */}
        {errorMsg && (
          <div className="mt-2">
            <ErrorMessage message="unsupported" />
          </div>
        )}

        {/* Footer Guidance */}
        <p className="mt-2 text-center text-[11px] text-slate-400 dark:text-slate-500">
          Supports YouTube, Instagram, TikTok, Spotify, SoundCloud & Pinterest
        </p>
      </form>
    </div>
  );
}
