export type PlatformType =
  | "youtube"
  | "instagram"
  | "tiktok"
  | "spotify"
  | "pinterest"
  | "soundcloud"
  | "unknown";

export interface MediaItem {
  quality: string;
  format: string;
  url: string;
  size?: string;
}

export interface MediaMetaData {
  title?: string;
  thumbnail?: string;
  author?: string;
  duration?: string;
}

export interface UnifiedResponse {
  success: boolean;
  platform?: PlatformType | string;
  metadata?: MediaMetaData;
  medias?: MediaItem[];
  message?: string;
  error?: string;
}
