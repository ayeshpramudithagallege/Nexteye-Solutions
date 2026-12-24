/**
 * Shared content types. Every piece of site content lives in src/data/*.ts
 * and is typed here, so a typo in a data file fails `npm run build`.
 */

/** An image shipped in /public (e.g. "/portfolio/chill-cafe/cover.webp"). */
export interface ImageItem {
  src: string;
  /** Smaller version for grids. Falls back to `src`. */
  thumb?: string;
  /** Describe the photo for screen readers. Required. */
  alt: string;
  /** Intrinsic size: prevents layout shift while images load. */
  width?: number;
  height?: number;
}

export type VideoOrientation = 'vertical' | 'horizontal';

/**
 * A video. Paste the public URL as-is:
 *  - Facebook:  https://www.facebook.com/reel/123…  or  …/videos/123…
 *  - TikTok:    https://www.tiktok.com/@nexteye.solutions/video/123…
 *  - YouTube:   https://www.youtube.com/watch?v=… , youtu.be/… , /shorts/…
 *  - Instagram: https://www.instagram.com/reel/ABC…/
 *  - Self-hosted file in /public: "/portfolio/client/video.mp4"
 * Anything that cannot be embedded is shown as a "Watch on …" link.
 */
export interface VideoItem {
  url: string;
  title?: string;
  /** Reels / TikTok / Shorts are 'vertical' (9:16); standard video is 'horizontal' (16:9). */
  orientation: VideoOrientation;
  /** Optional cover image shown before the video loads. */
  poster?: string;
  /**
   * Set to false when the platform refuses to play the video on other sites
   * (Facebook does this for reels with licensed music). The card then opens
   * the video on the platform instead of showing a broken player.
   */
  embeddable?: boolean;
}

/** A single covered event: a grand opening, a birthday shoot, etc. */
export interface EventItem {
  id: string;
  name: string;
  /** Only for photography events: which sub-category it belongs to. */
  category?: PhotoCategoryId;
  /** Free text, e.g. "March 2025". Leave out if unknown. */
  date?: string;
  /** Short, factual description. Leave out rather than guess. */
  description?: string;
  cover?: ImageItem;
  images: ImageItem[];
  videos: VideoItem[];
  /** Public Facebook post or album with the full set of photos. Opens on Facebook. */
  photosUrl?: string;
}

export type ClientCategoryId = 'hospitality' | 'video-production' | 'vehicle' | 'short-videos' | 'web';

/** A client with a dedicated project view. */
export interface Client {
  id: string;
  name: string;
  category: ClientCategoryId;
  description?: string;
  location?: string;
  cover?: ImageItem;
  videos: VideoItem[];
  images?: ImageItem[];
}

export type PhotoCategoryId = 'birthday' | 'preschool' | 'anniversary' | 'graduation' | 'other';
export type DesignCategoryId = 'social-media' | 'posters-flyers' | 'branding' | 'banners' | 'menus' | 'other';

export interface DesignItem {
  id: string;
  title?: string;
  category: DesignCategoryId;
  /** Client name, if the work was for a client. */
  client?: string;
  image: ImageItem;
}

/** Visual for a service card: one of the line drawings in components/art.ts. */
export type ArtKey = 'ribbon' | 'camera' | 'cup' | 'clapper' | 'car' | 'star' | 'phone' | 'pen' | 'browser';

export type PortfolioKind = 'events' | 'photo-events' | 'clients' | 'design' | 'showcase';

export interface Service {
  id: string;
  /** Set false to hide the service everywhere (cards, tabs, ticker, form). */
  enabled: boolean;
  name: string;
  /** Short label shown in the ticker and form chips. */
  short: string;
  description: string;
  art: ArtKey;
  /** Which portfolio tab shows this service's work. */
  portfolio: PortfolioKind;
  /** For client-based services: which clients belong here. */
  clientCategory?: ClientCategoryId;
}

/** A group of videos shown by industry, without naming the businesses. */
export interface ShowcaseGroup {
  id: string;
  label: string;
  videos: VideoItem[];
}

export interface SocialLink {
  id: 'tiktok' | 'facebook' | 'instagram' | 'youtube' | 'linkedin';
  label: string;
  /** Leave empty until the official profile URL is confirmed: empty links are not shown. */
  url: string;
}
