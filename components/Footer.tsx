"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full mt-auto pt-12 pb-8 px-4">
      <div className="max-w-5xl mx-auto border-t border-slate-200 dark:border-white/[0.08] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
          <span className="font-semibold text-slate-700 dark:text-slate-200">OmniMedia Downloader</span>
          <span className="text-slate-300 dark:text-white/20">•</span>
          <span>© {new Date().getFullYear()} All Rights Reserved</span>
          <span className="text-slate-300 dark:text-white/20">•</span>
          <a href="/about" className="hover:text-cyan-500 transition-colors underline-offset-4 hover:underline">About Creator</a>
        </div>

        <p className="text-[11px] text-slate-400 dark:text-slate-500 text-center sm:text-right max-w-md">
          Disclaimer: This tool is strictly for personal and educational use. We do not host any copyrighted content on our servers.
        </p>
      </div>
    </footer>
  );
}
