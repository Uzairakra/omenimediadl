"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import UrlInputBox from "@/components/UrlInputBox";
import MediaSkeleton from "@/components/MediaSkeleton";
import MediaResultCard from "@/components/MediaResultCard";
import ErrorMessage from "@/components/ErrorMessage";
import FeaturesGuide from "@/components/FeaturesGuide";
import Footer from "@/components/Footer";
import { UnifiedResponse } from "@/types/media";

const API_ENDPOINT = "https://all-in-one-media-downloader-zariiwebdev.vercel.app/api/download";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<UnifiedResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFetchMedia = async (targetUrl?: string) => {
    const linkToFetch = (targetUrl || url).trim();

    if (!linkToFetch) {
      setError("Please paste a valid video, reel, or audio URL to download.");
      return;
    }

    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: linkToFetch }),
      });

      // Handle HTTP 429 Too Many Requests
      if (response.status === 429) {
        throw new Error(
          "Rate limit exceeded! Please wait 20-30 seconds before sending another request."
        );
      }

      const data: UnifiedResponse = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || data.error || "Failed to extract media. Please check your link and try again."
        );
      }

      // Check if media options exist
      if (!data.medias || data.medias.length === 0) {
        throw new Error("No downloadable streams or files found for this URL.");
      }

      setResult(data);
    } catch (err: any) {
      console.error("Download fetch error:", err);
      setError(
        err.message || "An unexpected error occurred while processing the link."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleFetchMedia();
  };

  const handleSelectExample = (sampleUrl: string) => {
    setUrl(sampleUrl);
    handleFetchMedia(sampleUrl);
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setUrl("");
  };

  return (
    <main className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-background text-foreground grid-bg-overlay transition-colors duration-300">
      {/* Dynamic Ambient Neon Glowing Blobs */}
      <div className="glow-blob-indigo top-[5%] left-[5%] sm:left-[10%] w-[350px] sm:w-[550px] h-[300px] sm:h-[400px] opacity-70" />
      <div className="glow-blob-purple top-[25%] right-[5%] w-[320px] sm:w-[500px] h-[320px] sm:h-[450px] opacity-60" />
      <div className="glow-blob-emerald bottom-[15%] left-[10%] sm:left-[20%] w-[350px] sm:w-[500px] h-[280px] sm:h-[350px] opacity-50" />

      <div className="relative z-10 flex flex-col flex-1">
        {/* 1. Navbar */}
        <Navbar />

        {/* 2. Hero Section */}
        <HeroSection onSelectPlatformExample={handleSelectExample} />

        {/* 3. URL Input Box */}
        <div className="mt-2 mb-4">
          <UrlInputBox
            url={url}
            setUrl={setUrl}
            loading={loading}
            onSubmit={handleSubmit}
          />
        </div>

        {/* 4. Error Message (If any) */}
        {error && (
          <ErrorMessage
            message={error}
            onDismiss={() => setError(null)}
            onRetry={() => handleFetchMedia()}
          />
        )}

        {/* 5. Skeleton Loader (While Loading) */}
        {loading && <MediaSkeleton />}

        {/* 6. Media Result Card (When Data Arrives) */}
        {result && !loading && (
          <MediaResultCard data={result} onReset={handleReset} />
        )}

        {/* 7. Features & Guide Section */}
        <FeaturesGuide />
      </div>

      {/* 8. Footer */}
      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}