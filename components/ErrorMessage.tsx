"use client";

import React from "react";
import { ShieldAlert, X, RefreshCw, Lightbulb, WifiOff, Lock, AlertCircle, Clock } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onDismiss, onRetry }: ErrorMessageProps) {
  const lower = (message || "").toLowerCase();

  let config = {
    title: "Something Went Wrong",
    description: message || "An unexpected error occurred. Please try again.",
    tip: "Make sure your link is publicly accessible and try again.",
    Icon: AlertCircle,
    iconClass: "text-red-500 dark:text-red-400",
    badgeClass: "bg-red-50 border-red-200 text-red-600 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-400",
    wrapperClass: "border-red-200 dark:border-red-500/20 bg-red-50/50 dark:bg-red-950/10",
    glowClass: "shadow-[0_4px_32px_rgba(239,68,68,0.08)] dark:shadow-[0_4px_32px_rgba(239,68,68,0.12)]",
  };

  if (lower.includes("rate limit") || lower.includes("429")) {
    config = {
      ...config,
      title: "Rate Limit Reached",
      description: "Too many requests were sent in a short period of time. The API is temporarily throttling new requests.",
      tip: "Please wait 20–30 seconds before submitting a new download request.",
      Icon: Clock,
      iconClass: "text-amber-500 dark:text-amber-400",
      badgeClass: "bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-500/10 dark:border-amber-500/25 dark:text-amber-400",
      wrapperClass: "border-amber-200 dark:border-amber-500/20 bg-amber-50/50 dark:bg-amber-950/10",
      glowClass: "shadow-[0_4px_32px_rgba(245,158,11,0.08)] dark:shadow-[0_4px_32px_rgba(245,158,11,0.12)]",
    };
  } else if (lower.includes("unsupported") || lower.includes("invalid") || lower.includes("unrecognized")) {
    config = {
      ...config,
      title: "Unsupported or Invalid Link",
      description: "The URL entered doesn't match any supported platform pattern or appears to be malformed.",
      tip: "Paste a full link from YouTube, Instagram, TikTok, Spotify, SoundCloud, or Pinterest.",
      Icon: AlertCircle,
    };
  } else if (lower.includes("private") || lower.includes("restricted") || lower.includes("not found") || lower.includes("404")) {
    config = {
      ...config,
      title: "Media Unavailable",
      description: "The requested media could not be accessed. It may be private, age-restricted, or no longer available.",
      tip: "Only publicly visible content can be processed. Try a different link.",
      Icon: Lock,
      iconClass: "text-rose-500 dark:text-rose-400",
      badgeClass: "bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-500/10 dark:border-rose-500/25 dark:text-rose-400",
      wrapperClass: "border-rose-200 dark:border-rose-500/20 bg-rose-50/40 dark:bg-rose-950/10",
      glowClass: "shadow-[0_4px_32px_rgba(244,63,94,0.08)] dark:shadow-[0_4px_32px_rgba(244,63,94,0.12)]",
    };
  } else if (lower.includes("network") || lower.includes("failed to fetch") || lower.includes("connection")) {
    config = {
      ...config,
      title: "Connection Failed",
      description: "Unable to reach the download server. Please check your internet connection.",
      tip: "Ensure you are connected to the internet and the server is reachable.",
      Icon: WifiOff,
    };
  }

  const { title, description, tip, Icon, iconClass, badgeClass, wrapperClass, glowClass } = config;

  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4 mt-5">
      <div
        className={`glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 border ${wrapperClass} ${glowClass} relative overflow-hidden`}
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-red-400/40 to-transparent pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">

          {/* Icon + Content */}
          <div className="flex items-start gap-3.5 flex-1 min-w-0">
            <div className={`p-2.5 rounded-xl border ${badgeClass} shrink-0 mt-0.5`}>
              <Icon className={`w-4.5 h-4.5 sm:w-5 sm:h-5 ${iconClass}`} />
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  {title}
                </h4>
                <span className={`text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full border ${badgeClass}`}>
                  Error
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {description}
              </p>

              {/* Tip */}
              <div className="flex items-start gap-1.5 pt-1 text-xs text-slate-500 dark:text-slate-500">
                <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{tip}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all active:scale-95 cursor-pointer ${badgeClass} hover:shadow-sm`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            )}
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
