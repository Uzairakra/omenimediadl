"use client";

import React from "react";
import { Zap, ShieldCheck, Video, Headphones, Layers, Sparkles } from "lucide-react";

export default function FeaturesGuide() {
  const steps = [
    {
      num: "01",
      title: "Paste Media Link",
      desc: "Copy any video, reel, or track URL from YouTube, Instagram, TikTok, Spotify, etc.",
      icon: Layers,
    },
    {
      num: "02",
      title: "Live Stream Analysis",
      desc: "Our high-speed scrapers fetch available resolutions, bitrates, and direct stream links.",
      icon: Sparkles,
    },
    {
      num: "03",
      title: "Instant HD Download",
      desc: "Choose 4K, 1080p, 720p, or 320kbps MP3 and download immediately with zero ads.",
      icon: Zap,
    },
  ];

  const highlights = [
    {
      title: "Ultra HD & 4K Quality",
      desc: "Extract source-quality videos without compression or watermarks.",
      icon: Video,
      color: "from-cyan-500/15 to-blue-500/5",
      border: "border-cyan-500/20 dark:border-cyan-500/30",
      iconColor: "text-cyan-500 dark:text-cyan-400",
      iconBg: "bg-cyan-500/10 border-cyan-500/20",
    },
    {
      title: "Lossless 320kbps Audio",
      desc: "Convert and download tracks from Spotify, SoundCloud, and YouTube into crisp MP3s.",
      icon: Headphones,
      color: "from-purple-500/15 to-pink-500/5",
      border: "border-purple-500/20 dark:border-purple-500/30",
      iconColor: "text-purple-500 dark:text-purple-400",
      iconBg: "bg-purple-500/10 border-purple-500/20",
    },
    {
      title: "100% Free & Secure",
      desc: "No registrations, no intrusive popups, and direct high-bandwidth downloads.",
      icon: ShieldCheck,
      color: "from-emerald-500/15 to-teal-500/5",
      border: "border-emerald-500/20 dark:border-emerald-500/30",
      iconColor: "text-emerald-500 dark:text-emerald-400",
      iconBg: "bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-12 space-y-12">
      {/* 3 Step Workflow */}
      <div id="how-it-works" className="scroll-mt-24">
        <div className="text-center mb-8">
          <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white">
            How It Works
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Three simple steps to save your favorite media files
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:border-cyan-500/40 hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-black font-heading text-slate-300 dark:text-white/10 group-hover:text-cyan-500/40 dark:group-hover:text-cyan-400/30 transition-colors">
                    {step.num}
                  </span>
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base mb-1">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Highlights Grid */}
      <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-4 scroll-mt-24">
        {highlights.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`glass-card rounded-2xl p-6 border ${item.border} bg-gradient-to-br ${item.color} relative overflow-hidden transition-all duration-300 hover:scale-[1.02] shadow-sm hover:shadow-md`}
            >
              <div className={`p-3 rounded-xl border ${item.iconBg} inline-block mb-3`}>
                <Icon className={`w-5 h-5 ${item.iconColor}`} />
              </div>
              <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base mb-1.5">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300/80 leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
