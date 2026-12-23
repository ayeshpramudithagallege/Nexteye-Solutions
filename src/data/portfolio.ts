import type { Client, DesignCategoryId, DesignItem, EventItem, PhotoCategoryId } from './types';

/*
 * PORTFOLIO CONTENT
 * -----------------
 * Only real work goes here. Anything left empty shows a neutral
 * "being added" state on the site, never placeholder work.
 *
 * Images: put files in /public/portfolio/<folder>/ (run `npm run optimize-images`
 * to resize them, see README) and reference them as "/portfolio/<folder>/<file>.webp".
 * Videos: paste the public Facebook / TikTok / YouTube / Instagram URL.
 */

/* ---------------------------------------------------------------- */
/* 1. Grand Opening Coverage: one entry per event                    */
/* ---------------------------------------------------------------- */
export const grandOpenings: EventItem[] = [
  // Newest first. Photos: add cover and images once they are optimised (see README).
  {
    id: 'best-buy-matara',
    name: "Best Buy Matara Branch",
    date: '18 December 2026',
    description:
      "Grand opening event coverage with professional photography and promotional videos. NextEye Solutions also handles digital marketing for Best Buy's Galle Branch.",
    /** Cover frame of the Facebook reel. */
    cover: { src: '/portfolio/best-buy-matara/reel-cover.webp', thumb: '/portfolio/best-buy-matara/reel-cover-thumb.webp', alt: 'Best Buy Matara Branch grand opening', width: 720, height: 1280 },
    images: [],
    videos: [{ url: 'https://www.facebook.com/reel/1930622598091993', orientation: 'vertical', poster: '/portfolio/best-buy-matara/reel-cover-thumb.webp' }],
  },
  {
    id: 'kalathea-hikkaduwa-teaser',
    name: "Kalathea Hikkaduwa",
    date: '5 October 2026',
    description:
      "Created a pre-opening promotional teaser for Kalathea Villa, offering audiences an exclusive first look at the property ahead of its grand opening. Through engaging visual storytelling, the video built anticipation and introduced the villa's unique experience, encouraging viewers to stay tuned for the full villa tour.",
    /** Cover frame of the Facebook reel. */
    cover: { src: '/portfolio/kalathea-hikkaduwa-teaser/reel-cover.webp', thumb: '/portfolio/kalathea-hikkaduwa-teaser/reel-cover-thumb.webp', alt: 'Kalathea Hikkaduwa grand opening', width: 720, height: 1280 },
    images: [],
    videos: [{ url: 'https://www.facebook.com/reel/876527021845239', orientation: 'vertical', poster: '/portfolio/kalathea-hikkaduwa-teaser/reel-cover-thumb.webp' }],
  },
  {
    id: 'lumen-opticals',
    name: "Lumen Opticals",
    date: '10 September 2026',
    description:
      "Professional grand opening event coverage and digital content creation for Lumen Opticals, capturing the special moments, celebrations and launch highlights through engaging event videography and promotional content by NextEye Solutions.",
    /** Cover frame of the Facebook reel. */
    cover: { src: '/portfolio/lumen-opticals/reel-cover.webp', thumb: '/portfolio/lumen-opticals/reel-cover-thumb.webp', alt: 'Lumen Opticals grand opening', width: 720, height: 1280 },
    images: [],
    videos: [{ url: 'https://www.facebook.com/reel/1116791554251891', orientation: 'vertical', embeddable: false, poster: '/portfolio/lumen-opticals/reel-cover-thumb.webp' }],
  },
  {
    id: 'sellx-computer',
    name: "Sellx Computer",
    date: '22 August 2026',
    description:
      "NextEye Solutions served as the Official Digital Marketing Partner for the launch of the ASUS Exclusive Center by Sell-X Computers at Galle City Center. Our team managed the pre-launch digital marketing strategy, promotional campaigns and complete grand opening event coverage, capturing the key moments of this exciting milestone.",
    /** Cover frame of the Facebook reel. */
    cover: { src: '/portfolio/sellx-computer/reel-cover.webp', thumb: '/portfolio/sellx-computer/reel-cover-thumb.webp', alt: 'Sellx Computer grand opening', width: 720, height: 1280 },
    images: [],
    videos: [{ url: 'https://www.facebook.com/reel/1058427193800072', orientation: 'vertical', poster: '/portfolio/sellx-computer/reel-cover-thumb.webp' }],
  },
  {
    id: 'royal-car-wash',
    name: "Royal Car Wash",
    date: '20 July 2026',
    description:
      "Capturing the grand opening of Royal Car Wash & Workshop through professional event videography and promotional content, showcasing the launch, celebrations and the brand's new vehicle care facility. A special project by NextEye Solutions, bringing this business milestone to life through engaging visual storytelling.",
    /** Cover frame of the Facebook reel. */
    cover: { src: '/portfolio/royal-car-wash/reel-cover.webp', thumb: '/portfolio/royal-car-wash/reel-cover-thumb.webp', alt: 'Royal Car Wash grand opening', width: 720, height: 1280 },
    images: [],
    videos: [{ url: 'https://www.facebook.com/reel/1552293019605210', orientation: 'vertical', embeddable: false, poster: '/portfolio/royal-car-wash/reel-cover-thumb.webp' }],
  },
  {
    id: '2k-cut-salon',
    name: "2K Cut Salon",
    description:
      "Professional grand opening event coverage and digital content creation for 2K Cut Salon, capturing the launch celebrations and introducing its new men’s grooming experience in Kaluwella, Galle. Event coverage and promotional content by NextEye Solutions.",
    /** Cover frame of the Facebook reel. */
    cover: { src: '/portfolio/2k-cut-salon/reel-cover.webp', thumb: '/portfolio/2k-cut-salon/reel-cover-thumb.webp', alt: '2K Cut Salon grand opening', width: 720, height: 1280 },
    images: [],
    videos: [{ url: 'https://www.facebook.com/reel/2096008225237672', orientation: 'vertical', poster: '/portfolio/2k-cut-salon/reel-cover-thumb.webp' }],
  },
];

/* ---------------------------------------------------------------- */
/* 2. Photography & Photo Shoots                                     */
/* ---------------------------------------------------------------- */
export const photoCategories: { id: PhotoCategoryId; label: string }[] = [
  { id: 'birthday', label: 'Birthday Photography' },
  { id: 'preschool', label: 'Preschool Events' },
  { id: 'anniversary', label: 'Anniversary Photography' },
  { id: 'graduation', label: 'Graduation Photography' },
  { id: 'other', label: 'Other Event Photography' },
];

/** One entry per shoot. `category` decides which filter it appears under. */
export const photoEvents: EventItem[] = [
  // { id: 'example-birthday', name: '…', category: 'birthday', cover: { … }, images: [ … ], videos: [] },
];

/* ---------------------------------------------------------------- */
/* 3–7. Client projects                                              */
/* ---------------------------------------------------------------- */
export const clients: Client[] = [
  // 3. Restaurant & Hospitality Promotions
  { id: 'chill-cafe', name: 'Chill Cafe', category: 'hospitality', videos: [] },
  { id: 'solara-bloom-villas', name: 'Solara Bloom Villas', category: 'hospitality', videos: [] },
  { id: 'kalathea-hikkaduwa', name: 'Kalathea Hikkaduwa', category: 'hospitality', videos: [] },
  { id: 'deep-seafood', name: 'Deep Seafood', category: 'hospitality', videos: [] },
  { id: 'shallow', name: 'Shallow', category: 'hospitality', videos: [] },

  // 4. Video Production
  { id: 'bestbuy', name: 'BestBuy', category: 'video-production', videos: [] },
  { id: 'star-bag', name: 'Star Bag', category: 'video-production', videos: [] },
  { id: 'priyantha-tire-auto', name: 'Priyantha Tire Auto', category: 'video-production', videos: [] },

  // 5. Vehicle Video Shoots
  { id: 'tharusha-holding', name: 'Tharusha Holding', category: 'vehicle', videos: [] },
  { id: 'ravi-auto-hub', name: 'Ravi Auto Hub', category: 'vehicle', videos: [] },
  { id: 'vijayamuni-motors', name: 'Vijayamuni Motors', category: 'vehicle', videos: [] },

  // 6. Website Design & Development: add website projects with category: 'web'.

  // 7. Short Videos & Creative Productions
  { id: 'sellx', name: 'SellX', category: 'short-videos', videos: [] },
  { id: 'mobile-vision', name: 'Mobile Vision', category: 'short-videos', videos: [] },
];

/*
 * Adding videos to a client, for example:
 *   { id: 'chill-cafe', name: 'Chill Cafe', category: 'hospitality',
 *     cover: { src: '/portfolio/chill-cafe/cover.webp', alt: 'Chill Cafe interior', width: 1200, height: 1500 },
 *     videos: [
 *       { url: 'https://www.facebook.com/reel/1234567890', orientation: 'vertical', title: 'Weekend menu reel' },
 *       { url: 'https://www.youtube.com/watch?v=abc123', orientation: 'horizontal' },
 *     ] },
 */

/* ---------------------------------------------------------------- */
/* 8. Graphic Design                                                 */
/* ---------------------------------------------------------------- */
/** Filters only appear for categories that contain at least one design. */
export const designCategories: { id: DesignCategoryId; label: string }[] = [
  { id: 'social-media', label: 'Social Media Posts' },
  { id: 'posters-flyers', label: 'Posters & Flyers' },
  { id: 'branding', label: 'Logos & Branding' },
  { id: 'banners', label: 'Banners' },
  { id: 'menus', label: 'Menus' },
  { id: 'other', label: 'Other' },
];

export const designs: DesignItem[] = [
  // { id: 'chill-cafe-menu', title: 'Menu design', client: 'Chill Cafe', category: 'menus',
  //   image: { src: '/portfolio/design/chill-cafe-menu.webp', thumb: '/portfolio/design/chill-cafe-menu-thumb.webp', alt: '…', width: 1200, height: 1500 } },
];
