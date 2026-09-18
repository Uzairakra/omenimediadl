"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Layers, HelpCircle, Shield, Menu, X, Sun, Moon, User } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  const navLinks = [
    { id: "platforms", label: "Platforms", icon: Layers },
    { id: "how-it-works", label: "How It Works", icon: HelpCircle },
    { id: "features", label: "Features", icon: Shield },
  ];

  return (
    <header className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6 pb-2 relative z-50">
      <nav className="glass-panel rounded-2xl px-4 sm:px-6 py-3 sm:py-3.5 shadow-lg relative border border-[var(--glass-border)]">
        {/* Top specular line */}
        <div className="absolute top-0 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent pointer-events-none rounded-full" />

        <div className="flex items-center justify-between gap-3">

          {/* ── BRAND ── */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-base sm:text-xl tracking-tight text-slate-900 dark:text-white leading-none">
                  Omni<span className="text-cyan-500">Media</span>
                </span>
                
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 hidden sm:block mt-0.5 font-medium leading-none">
                Universal Media Downloader
              </p>
            </div>
          </Link>

          {/* ── CENTER NAV (desktop) ── */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-cyan-500/8 dark:hover:bg-cyan-500/10 transition-all cursor-pointer"
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}

            <Link
              href="/about"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-cyan-500/8 dark:hover:bg-cyan-500/10 transition-all cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>About</span>
            </Link>
          </div>

          {/* ── RIGHT: Quality badge + theme toggle + hamburger ── */}
          <div className="flex items-center gap-2">
            {/* Quality Badge */}
            {/* <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] text-xs font-semibold text-slate-700 dark:text-slate-200 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]" />
              <span>Fast • HD</span>
            </div> */}

            {/* Dark / Light toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="p-2 sm:p-2.5 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-300 hover:border-cyan-400/40 transition-all cursor-pointer shadow-sm"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              ) : (
                <Moon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              )}
            </button>

            {/* Hamburger (mobile) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-300 transition cursor-pointer"
              aria-label="Open menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* ── MOBILE DRAWER ── */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-[var(--glass-border)] flex flex-col gap-1">
            {navLinks.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-cyan-500/8 dark:hover:bg-cyan-500/10 hover:text-cyan-600 dark:hover:text-cyan-300 transition flex items-center gap-3 cursor-pointer"
              >
                <Icon className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
                <span>{label}</span>
              </button>
            ))}

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-cyan-500/8 dark:hover:bg-cyan-500/10 hover:text-cyan-600 dark:hover:text-cyan-300 transition flex items-center gap-3 cursor-pointer"
            >
              <User className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
              <span>About</span>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
