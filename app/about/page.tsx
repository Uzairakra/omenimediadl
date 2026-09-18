import React from "react";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
  Globe,
  Mail,
  Sparkles,
  ArrowLeft,
  Layers,
  ShieldCheck,
  Zap,
  ExternalLink,
  MapPin,
} from "lucide-react";

import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPostman,
} from "react-icons/si";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export const metadata = {
  title: "About | OmniMedia Downloader",
  description:
    "About the creator and developer of OmniMedia Universal Downloader.",
};

export default function AboutPage() {
  const profile = {
    name: "Uzair Akram",
    role: "Backend Developer",
    bio: "Passionate developer building modern, high-performance web applications and tools. Creator of OmniMedia Downloader — designed to make media saving fast, seamless, and ad-free.",
    location: "Pakistan",
    email: "zariiwebdev@gmail.com",
    github: "https://github.com/Uzairakra",
    instagram: "https://instagram.com/itspy.uzair",
    portfolio: "/",
  };

  const highlights = [
    {
      icon: Zap,
      title: "Fast & Optimized",
      description:
        "Built with Next.js and modern web technologies for a fast and responsive experience.",
    },
    {
      icon: ShieldCheck,
      title: "Privacy Focused",
      description:
        "Designed with clean data handling and a focus on keeping the user experience simple.",
    },
    {
      icon: Layers,
      title: "Universal Support",
      description:
        "A unified interface designed to work with multiple media platforms and formats.",
    },
  ];

  const techStack = [
    {
      name: "Next.js",
      category: "Framework",
      icon: SiNextdotjs,
      cardHover:
        "hover:border-slate-500/40 hover:bg-slate-900/[0.04] dark:hover:border-white/30 dark:hover:bg-white/[0.08]",
      iconHover:
        "group-hover:border-slate-400/50 group-hover:bg-slate-900/10 group-hover:text-slate-900 dark:group-hover:border-white/30 dark:group-hover:bg-white/10 dark:group-hover:text-white",
    },
    {
      name: "React",
      category: "Frontend",
      icon: SiReact,
      cardHover:
        "hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] dark:hover:border-cyan-400/30 dark:hover:bg-cyan-400/[0.07]",
      iconHover:
        "group-hover:border-cyan-400/40 group-hover:bg-cyan-400/10 group-hover:text-cyan-500 dark:group-hover:text-cyan-400",
    },
    {
      name: "TypeScript",
      category: "Language",
      icon: SiTypescript,
      cardHover:
        "hover:border-blue-500/40 hover:bg-blue-500/[0.06] dark:hover:border-blue-400/30 dark:hover:bg-blue-400/[0.07]",
      iconHover:
        "group-hover:border-blue-500/40 group-hover:bg-blue-500/10 group-hover:text-blue-600 dark:group-hover:text-blue-400",
    },
    {
      name: "Tailwind CSS",
      category: "Styling",
      icon: SiTailwindcss,
      cardHover:
        "hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] dark:hover:border-cyan-400/30 dark:hover:bg-cyan-400/[0.07]",
      iconHover:
        "group-hover:border-cyan-400/40 group-hover:bg-cyan-400/10 group-hover:text-cyan-500 dark:group-hover:text-cyan-400",
    },
    {
      name: "Node.js",
      category: "Backend",
      icon: SiNodedotjs,
      cardHover:
        "hover:border-green-500/40 hover:bg-green-500/[0.06] dark:hover:border-green-400/30 dark:hover:bg-green-400/[0.07]",
      iconHover:
        "group-hover:border-green-500/40 group-hover:bg-green-500/10 group-hover:text-green-600 dark:group-hover:text-green-400",
    },
    {
      name: "REST API",
      category: "API",
      icon: SiPostman,
      cardHover:
        "hover:border-orange-500/40 hover:bg-orange-500/[0.06] dark:hover:border-orange-400/30 dark:hover:bg-orange-400/[0.07]",
      iconHover:
        "group-hover:border-orange-500/40 group-hover:bg-orange-500/10 group-hover:text-orange-500 dark:group-hover:text-orange-400",
    },
  ];

  return (
    <main className="relative flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground grid-bg-overlay transition-colors duration-300">
      {/* ================= BACKGROUND GLOWS ================= */}

      <div className="glow-blob-indigo pointer-events-none absolute left-[-120px] top-[8%] h-[260px] w-[260px] opacity-40 sm:left-[5%] sm:h-[350px] sm:w-[350px] sm:opacity-60 lg:h-[450px] lg:w-[450px]" />

      <div className="glow-blob-purple pointer-events-none absolute right-[-140px] top-[28%] h-[260px] w-[260px] opacity-35 sm:right-[5%] sm:h-[380px] sm:w-[380px] sm:opacity-50 lg:h-[480px] lg:w-[480px]" />

      <div className="glow-blob-emerald pointer-events-none absolute bottom-[12%] left-[-100px] h-[240px] w-[240px] opacity-30 sm:left-[10%] sm:h-[350px] sm:w-[350px] sm:opacity-40 lg:h-[450px] lg:w-[450px]" />

      <div className="relative z-10 flex min-h-screen flex-1 flex-col">
        {/* ================= NAVBAR ================= */}

        <Navbar />

        {/* ================= BACK LINK ================= */}

        <div className="mx-auto w-full max-w-5xl px-4 pt-5 sm:px-6 sm:pt-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition-colors hover:text-cyan-500 dark:text-slate-400 dark:hover:text-cyan-400 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Downloader</span>
          </Link>
        </div>

        {/* ================= MAIN CONTENT ================= */}

        <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
          {/* ================= PAGE HEADER ================= */}

          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10 lg:mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold text-cyan-600 dark:text-cyan-400 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Developer & Project Info</span>
            </div>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
              About the <span className="gradient-text">Creator</span>
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-base sm:leading-7">
              Meet the developer behind OmniMedia Downloader and the ideas
              driving this project.
            </p>
          </div>

          {/* ================= PROFILE CARD ================= */}

          <div className="relative mb-6 overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] shadow-xl backdrop-blur-xl sm:mb-8 sm:rounded-3xl lg:mb-10">
            <div className="p-5 sm:p-7 md:p-8 lg:p-10">
              {/* Profile Information */}

              <div className="min-w-0">
                {/* Name + Role - Centered on Mobile, Left-aligned on Desktop */}

                <div className="flex flex-col items-center sm:flex-row sm:flex-wrap sm:items-center gap-3">
                  <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl text-center sm:text-left">
                    {profile.name}
                  </h2>

                  <span className="inline-flex items-center rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {profile.role}
                  </span>
                </div>

                {/* Location - Centered on Mobile */}

                <div className="mt-3 flex items-center justify-center sm:justify-start gap-2 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                  <MapPin className="h-4 w-4 shrink-0 text-cyan-500" />
                  <span>{profile.location}</span>
                </div>

                {/* Bio - Centered text on mobile, left on desktop */}

                <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base sm:leading-7 text-center sm:text-left mx-auto sm:mx-0">
                  {profile.bio}
                </p>
              </div>

              {/* Divider */}

              <div className="my-6 h-px bg-slate-200/70 dark:bg-white/[0.08] sm:my-7" />

              {/* Social Links */}

              <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
                {/* GitHub */}

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 sm:w-auto sm:text-sm dark:border-white/[0.08] dark:bg-white/[0.08] dark:hover:bg-white/[0.14]"
                >
                  <GithubIcon className="h-4 w-4" />

                  <span>GitHub</span>

                  <ExternalLink className="h-3 w-3 opacity-50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* Instagram */}

                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-pink-500/20 bg-pink-500/10 px-4 py-2.5 text-xs font-medium text-pink-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-pink-500/15 sm:w-auto sm:text-sm dark:text-pink-400"
                >
                  <InstagramIcon className="h-4 w-4" />

                  <span>Instagram</span>

                  <ExternalLink className="h-3 w-3 opacity-50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* Website */}

                <a
                  href={profile.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/20 bg-cyan-500/10 px-4 py-2.5 text-xs font-medium text-cyan-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-500/15 sm:w-auto sm:text-sm dark:text-cyan-400"
                >
                  <Globe className="h-4 w-4" />

                  <span>Website</span>

                  <ExternalLink className="h-3 w-3 opacity-50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* Contact */}

                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--glass-border)] bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/30 hover:text-cyan-500 sm:w-auto sm:text-sm dark:text-slate-300 dark:hover:text-cyan-400"
                >
                  <Mail className="h-4 w-4" />

                  <span>Contact</span>
                </a>
              </div>
            </div>
          </div>

          {/* ================= HIGHLIGHTS ================= */}

          <div className="mb-6 grid grid-cols-1 gap-3 sm:mb-8 sm:grid-cols-2 sm:gap-4 lg:mb-10 lg:grid-cols-3 lg:gap-5">
            {highlights.map((item, idx) => {
              const Icon = item.icon;

              return (
                <div
                  key={idx}
                  className="group rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/20 hover:shadow-lg sm:p-6 "
                >
                  {/* Icon */}

                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-500 transition-all duration-300 group-hover:scale-105 group-hover:border-cyan-500/30 group-hover:bg-cyan-500/15 dark:text-cyan-400">
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Title */}

                  <h3 className="mb-2 font-heading text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  {/* Description */}

                  <p className="text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm sm:leading-6">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* ================= TECH STACK ================= */}

          <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-5 shadow-sm backdrop-blur-xl sm:p-7 lg:p-8">
            {/* Heading */}

            <div className="mb-6 text-center sm:mb-8">
              <div className="mb-2 flex items-center justify-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-500" />

                <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white sm:text-base">
                  Technology Stack
                </h4>
              </div>

              <p className="mx-auto max-w-lg text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm sm:leading-6">
                Technologies used to build and power this project.
              </p>
            </div>

            {/* Technologies */}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {techStack.map((tech) => {
                const Icon = tech.icon;

                return (
                  <div
                    key={tech.name}
                    className={`
                      group flex min-h-[76px] items-center gap-3
                      rounded-xl
                      border border-slate-200/80
                      bg-slate-50/70
                      p-3.5
                      shadow-sm
                      transition-all duration-300 ease-out
                      hover:-translate-y-1
                      hover:shadow-md
                      dark:border-white/[0.08]
                      dark:bg-white/[0.025]
                      ${tech.cardHover}
                    `}
                  >
                    {/* Logo */}

                    <div
                      className={`
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-lg
                        border border-slate-200
                        bg-white
                        text-slate-600
                        shadow-sm
                        transition-all duration-300
                        group-hover:scale-110
                        dark:border-white/[0.08]
                        dark:bg-white/[0.05]
                        dark:text-slate-300
                        ${tech.iconHover}
                      `}
                    >
                      <Icon className="h-5 w-5 sm:h-[21px] sm:w-[21px]" />
                    </div>

                    {/* Name + Category */}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {tech.name}
                      </p>

                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
                        {tech.category}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* ================= FOOTER ================= */}

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}