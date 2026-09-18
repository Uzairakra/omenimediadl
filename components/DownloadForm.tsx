"use client";

import { useState } from "react";
import { Link2, Download, Sparkles, ArrowDownToLine, AlertCircle, CheckCircle2 } from "lucide-react";

export default function DownloadForm() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchedData, setFetchedData] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Advanced Platform Detector & RegEx Validator
  const detectPlatformAndValidate = (inputUrl: string) => {
    const ytPattern = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/i;
    const instaPattern = /^(https?:\/\/)?(www\.)?instagram\.com\/.+$/i;
    const tiktokPattern = /^(https?:\/\/)?(www\.)?(tiktok\.com|vm\.tiktok\.com)\/.+$/i;
    const fbPattern = /^(https?:\/\/)?(www\.)?(facebook\.com|fb\.watch)\/.+$/i;

    if (ytPattern.test(inputUrl)) return { valid: true, platform: "YouTube" };
    if (instaPattern.test(inputUrl)) return { valid: true, platform: "Instagram" };
    if (tiktokPattern.test(inputUrl)) return { valid: true, platform: "TikTok" };
    if (fbPattern.test(inputUrl)) return { valid: true, platform: "Facebook" };

    // Generic URL fallback
    const genericPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i;
    if (genericPattern.test(inputUrl)) return { valid: true, platform: "Web Media" };

    return { valid: false, platform: null };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedUrl = url.trim();
    if (!trimmedUrl) {
      setError("Baraye meherbani koi media link enter karein.");
      return;
    }

    const validation = detectPlatformAndValidate(trimmedUrl);
    if (!validation.valid) {
      setError("Invalid URL format! Support platforms: YouTube, Instagram, TikTok, Facebook.");
      return;
    }
    
    setLoading(true);
    setFetchedData(null);

    // Call backend API matching UnifiedResponse architecture
    fetch("/api/download", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url: trimmedUrl, platform: validation.platform }),
    })
      .then(async (res) => {
        const data = await res.json();
        
        // Handle HTTP 429 Too Many Requests explicitly
        if (res.status === 429) {
          throw new Error("Bohat zyada requests aa chuki hain (Rate Limit Exceeded). Thodi der baad dobara koshish karein!");
        }

        if (!res.ok) {
          throw new Error(data.message || "Media details fetch karne mein nakami hui.");
        }
        return data;
      })
      .then((data) => {
        setLoading(false);
        setFetchedData({
          title: data.metadata?.title || data.title || "Futuristic Media File",
          author: data.metadata?.author || data.author || `${validation.platform} Creator`,
          duration: data.metadata?.duration || data.duration || "03:45",
          thumbnail: data.metadata?.thumbnail || data.thumbnail || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
          medias: data.medias || data.formats || [
            { format: "MP4", quality: "1080p", url: "#" },
            { format: "MP4", quality: "720p", url: "#" },
            { format: "MP4", quality: "480p", url: "#" },
            { format: "MP3", quality: "128kbps", url: "#" },
          ]
        });
      })
      .catch((err) => {
        setLoading(false);
        setError(err.message || "Kuch galat ho gaya. Apna link check karein.");
      });
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Main Input Card */}
      <div className="p-6 md:p-8 glass-panel rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Futuristic Media Engine</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground via-sky-200 to-sky-400">
            Paste & Download Instantly
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Support YouTube, Instagram, TikTok, Facebook and high-speed media links.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative flex items-center">
            <div className="absolute left-4 text-muted-foreground">
              <Link2 className="w-5 h-5 text-sky-400" />
            </div>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste your video or media link here..."
              className="w-full pl-12 pr-32 py-4 rounded-2xl bg-background/50 border border-border/80 text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500 transition-all shadow-inner"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-medium text-sm shadow-lg shadow-sky-500/25 hover:opacity-95 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Fetch</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Proper Error Message Display */}
        {error && (
          <div className="mt-4 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2.5 animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* SKELETON LOADER */}
      {loading && (
        <div className="p-6 md:p-8 glass-panel rounded-3xl shadow-xl animate-pulse space-y-6 flex flex-col items-center">
          <div className="w-40 h-40 rounded-2xl bg-muted/60" />
          <div className="space-y-3 w-full text-center">
            <div className="h-6 bg-muted/60 rounded-md w-3/4 mx-auto" />
            <div className="h-4 bg-muted/40 rounded-md w-1/2 mx-auto" />
          </div>
          <div className="w-full space-y-3 pt-4 border-t border-border/50">
            <div className="h-10 bg-muted/50 rounded-xl w-full" />
            <div className="h-10 bg-muted/50 rounded-xl w-full" />
            <div className="h-10 bg-muted/50 rounded-xl w-full" />
          </div>
        </div>
      )}

      {/* FETCHED RESULT PREVIEW */}
      {fetchedData && !loading && (
        <div className="p-6 md:p-8 glass-panel rounded-3xl shadow-xl border border-sky-500/30 space-y-6 transition-all animate-fadeIn">
          
          {/* Metadata Section (Centered Thumbnail, Title & Author/Duration) */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden bg-sky-500/10 border border-sky-500/30 shadow-lg relative shrink-0">
              <img 
                src={fetchedData.thumbnail} 
                alt="Thumbnail" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="space-y-1 w-full max-w-lg">
              <h3 className="font-bold text-foreground text-base md:text-lg line-clamp-2">
                {fetchedData.title}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground flex items-center justify-center gap-2">
                <span>{fetchedData.author}</span>
                <span>•</span>
                <span>{fetchedData.duration}</span>
              </p>
            </div>
          </div>

          <div className="w-full h-[1px] bg-border/60" />

          {/* Formats Table Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Available Downloads</span>
              <span className="text-xs text-sky-400 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Ready
              </span>
            </div>

            <div className="w-full overflow-x-auto rounded-2xl border border-border/80 bg-background/30 backdrop-blur-md">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border/80 text-muted-foreground text-xs uppercase tracking-wider bg-background/50">
                    <th className="py-3 px-4 font-semibold">Format</th>
                    <th className="py-3 px-4 font-semibold">Quality</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {fetchedData.medias.map((item: any, idx: number) => (
                    <tr key={idx} className="hover:bg-sky-500/5 transition-colors group">
                      <td className="py-3.5 px-4 font-bold text-foreground">{item.format || "MP4"}</td>
                      <td className="py-3.5 px-4 text-sky-400 font-medium">{item.quality}</td>
                      <td className="py-3.5 px-4 text-right">
                        <a
                          href={item.url || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-medium shadow-md shadow-sky-500/20 hover:opacity-95 active:scale-95 transition-all cursor-pointer"
                        >
                          <ArrowDownToLine className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}