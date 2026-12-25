import type { Client, DesignCategoryId, DesignItem, EventItem, PhotoCategoryId, ShowcaseGroup } from './types';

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
    photosUrl: 'https://www.facebook.com/permalink.php?story_fbid=pfbid012DmxNKnnBskMB4x8Kn8fGn8xMrVuN1ovTEqubHShzUUFy3p77QitxhjMXG69uG4l&id=61585415642580',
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
    photosUrl: 'https://www.facebook.com/permalink.php?story_fbid=pfbid02bqWo7EqP4eaHt974Hg7k3rYEnppqjHyyJyaEZEtC9aEPsoiDKsYffFwrLRpJeK9Yl&id=61585415642580',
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
  // Photos for these are on Facebook (photosUrl). Add images: [...] to show a gallery on the site as well.
  {
    id: 'malshi-chandika',
    name: "Malshi & Chandika",
    category: 'other',
    description:
      "A couple photoshoot in the beautiful surroundings of Galle, capturing Malshi & Chandika's love story.",
    cover: { src: '/portfolio/malshi-chandika/cover.webp', alt: "Malshi and Chandika during their couple photoshoot in Galle", width: 388, height: 540 },
    images: [],
    videos: [],
    photosUrl: 'https://www.facebook.com/permalink.php?story_fbid=pfbid02SmtMfoJ6pexSDd62NAd7Mni9WGTq2LV31DxvB2RvMxZ9fmaGBKtv1XNxVHatDXgSl&id=61585415642580',
  },
  {
    id: 'pawan-gamage-graduation',
    name: "Pawan Gamage",
    category: 'graduation',
    description:
      "Graduation shoot for Pawan Gamage, graduating from William Angliss Institute Colombo Academy of Hospitality Management at SLIIT, against the backdrop of Shangri-La Colombo.",
    cover: { src: '/portfolio/pawan-gamage-graduation/cover.webp', alt: "Pawan Gamage in his graduation suit", width: 565, height: 377 },
    images: [],
    videos: [],
    photosUrl: 'https://www.facebook.com/permalink.php?story_fbid=pfbid06acGZQfPVKjo9kkbQFa3vRs526uVzwFXeFMJZLxd8ksGBdwEXaeVQ2FXCgVhwGvul&id=61585415642580',
  },
  {
    id: 'chamodya-24th-birthday',
    name: "Chamodya's 24th Birthday",
    category: 'birthday',
    description:
      "Chamodya's 24th birthday celebration, a special day filled with happiness, love and unforgettable memories.",
    cover: { src: '/portfolio/chamodya-24th-birthday/cover.webp', alt: 'Chamodya beside her birthday cake by candlelight', width: 377, height: 565 },
    images: [],
    videos: [],
    photosUrl: 'https://www.facebook.com/permalink.php?story_fbid=pfbid0iq82KApWTcL9pjez27Gj5KprmeTAgHEQiwPQHsqDETM2nFjbBoYYHhv5uNJ7Z5Hql&id=61571738772408',
  },
  {
    id: '2k-cut-salon-photo-shoot',
    name: "2K Cut Salon Grand Opening",
    category: 'other',
    description:
      "Grand opening photo shoot for 2K Cut Salon at its new location on Colombo Road, Kaluwella, Galle.",
    cover: { src: '/portfolio/2k-cut-salon-photo-shoot/cover.webp', alt: "2K Cut Salon shopfront decorated with balloons for its grand opening", width: 449, height: 395 },
    images: [],
    videos: [],
    photosUrl: 'https://www.facebook.com/permalink.php?story_fbid=pfbid02bqWo7EqP4eaHt974Hg7k3rYEnppqjHyyJyaEZEtC9aEPsoiDKsYffFwrLRpJeK9Yl&id=61585415642580',
  },
  {
    id: 'lumen-opticals-photo-shoot',
    name: "Lumen Opticals Grand Opening",
    category: 'other',
    description:
      "Grand opening photography for Lumen Opticals in Karapitiya.",
    cover: { src: '/portfolio/lumen-opticals-photo-shoot/cover.webp', alt: "Lumen Opticals shopfront decorated for its grand opening", width: 565, height: 377 },
    images: [],
    videos: [],
    photosUrl: 'https://www.facebook.com/permalink.php?story_fbid=pfbid012DmxNKnnBskMB4x8Kn8fGn8xMrVuN1ovTEqubHShzUUFy3p77QitxhjMXG69uG4l&id=61585415642580',
  },
  {
    id: 'chanka-devmini',
    name: "Chanka & Devmini's Home Coming",
    category: 'other',
    description:
      "A homecoming photoshoot along the quiet charm of the coastal railway, celebrating Chanka & Devmini's love story.",
    cover: { src: '/portfolio/chanka-devmini/cover.webp', alt: "Chanka and Devmini in their homecoming outfits at a railway station", width: 377, height: 565 },
    images: [],
    videos: [],
    photosUrl: 'https://www.facebook.com/permalink.php?story_fbid=pfbid0iWSsrWm3hya2A7yJQre38dF7VweCxNpcpFSab3H3zxYgxv6wxLgzM7orMweqRcHEl&id=61585415642580',
  },
  {
    id: 'urvashi-first-birthday',
    name: "Urvashi's 1st Birthday",
    category: 'birthday',
    description:
      "Celebrating Urvashi's 1st birthday, a precious milestone filled with love and joy.",
    cover: { src: '/portfolio/urvashi-first-birthday/cover.webp', alt: "Urvashi with her parents beside her first birthday cake", width: 565, height: 377 },
    images: [],
    videos: [],
    photosUrl: 'https://www.facebook.com/permalink.php?story_fbid=pfbid031brZV7Lx1q9iwUrQkbN8ffq26NybWT3ZAa4VmoqN587ZLkB5dZKYr5zXRwK5K5K7l&id=61585415642580',
  },  {
    id: 'clothing-brand-photo-shoot',
    name: 'Clothing Brand Photo Shoot',
    category: 'other',
    description: 'Fashion photo shoot for a Sri Lankan musicwear clothing brand.',
    cover: { src: '/portfolio/clothing-brand-photo-shoot/cover.webp', alt: 'Two models in white printed T-shirts, one wearing headphones', width: 394, height: 525 },
    images: [],
    videos: [],
    photosUrl: 'https://www.facebook.com/permalink.php?story_fbid=pfbid0p547XfXVnvQhzUDeqmNqtKxrxPxRcNWmUurjNu9qjdtCiiXn58T6bqtEJifGDeYBl&id=61573866092053',
  },
];

/* ---------------------------------------------------------------- */
/* 3. Restaurant & Hospitality: best work by type, no business names */
/* ---------------------------------------------------------------- */
export const hospitalityShowcase: ShowcaseGroup[] = [
  {
    id: 'hotels-villas',
    label: 'Hotels & Villas',
    videos: [
      { url: 'https://www.tiktok.com/@deep.sea.food.res/video/7608143896576527636', orientation: 'vertical', poster: '/portfolio/hospitality/tiktok-7608143896576527636.webp' },
      { url: 'https://www.facebook.com/story.php?story_fbid=122139620061481097&id=61594432916354', orientation: 'vertical', poster: '/portfolio/hospitality/fb-122139620061481097.webp' },
      { url: 'https://www.facebook.com/reel/3190536564484558', orientation: 'vertical', poster: '/portfolio/hospitality/fb-3190536564484558.webp' },
      { url: 'https://www.facebook.com/story.php?story_fbid=122139223083481097&id=61594432916354', orientation: 'vertical', poster: '/portfolio/hospitality/fb-122139223083481097.webp' },
      { url: 'https://www.facebook.com/reel/1769323324346219', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1769323324346219.webp' },
      { url: 'https://www.facebook.com/reel/963826889904725', orientation: 'vertical', poster: '/portfolio/hospitality/fb-963826889904725.webp' },
      { url: 'https://www.facebook.com/reel/1561838009303586', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1561838009303586.webp' },
      { url: 'https://www.facebook.com/reel/1393692252551487', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1393692252551487.webp' },
      { url: 'https://www.facebook.com/reel/2137648393538607', orientation: 'vertical', poster: '/portfolio/hospitality/fb-2137648393538607.webp' },
      { url: 'https://www.facebook.com/reel/1668006384324842', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1668006384324842.webp' },
      { url: 'https://www.tiktok.com/@deep.sea.food.res/video/7578004652193598727', orientation: 'vertical', poster: '/portfolio/hospitality/tiktok-7578004652193598727.webp' },
      { url: 'https://www.tiktok.com/@deep.sea.food.res/video/7571147519766334727', orientation: 'vertical', poster: '/portfolio/hospitality/tiktok-7571147519766334727.webp' },
      { url: 'https://www.facebook.com/reel/947861584826331', orientation: 'vertical', poster: '/portfolio/hospitality/fb-947861584826331.webp' },
    ],
  },
  {
    id: 'restaurants-cafes',
    label: 'Restaurants & Cafés',
    videos: [
      { url: 'https://www.facebook.com/reel/1092457650468717', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1092457650468717.webp' },
      { url: 'https://www.facebook.com/reel/1692975915627638', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1692975915627638.webp' },
      { url: 'https://www.tiktok.com/@deep.sea.food.res/video/7569238034571447560', orientation: 'vertical', poster: '/portfolio/hospitality/tiktok-7569238034571447560.webp' },
      { url: 'https://www.facebook.com/reel/1207158371654022', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1207158371654022.webp' },
      { url: 'https://www.facebook.com/reel/1113144868362713', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1113144868362713.webp' },
      { url: 'https://www.facebook.com/reel/2381139329310268', orientation: 'vertical', poster: '/portfolio/hospitality/fb-2381139329310268.webp' },
      { url: 'https://www.facebook.com/reel/1182084054766993', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1182084054766993.webp' },
      { url: 'https://www.facebook.com/reel/1813502319902784', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1813502319902784.webp' },
      { url: 'https://www.facebook.com/reel/1916485519346391', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1916485519346391.webp' },
      { url: 'https://www.facebook.com/reel/1695540365690389', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1695540365690389.webp' },
      { url: 'https://www.facebook.com/reel/1871426290520551', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1871426290520551.webp' },
      { url: 'https://www.facebook.com/reel/1881381056396330', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1881381056396330.webp' },
      { url: 'https://www.facebook.com/reel/1672597877577444', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1672597877577444.webp' },
      { url: 'https://www.facebook.com/reel/1131418686308939', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1131418686308939.webp' },
      { url: 'https://www.facebook.com/reel/4423908104498345', orientation: 'vertical', poster: '/portfolio/hospitality/fb-4423908104498345.webp' },
      { url: 'https://www.facebook.com/reel/1022684457556061', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1022684457556061.webp' },
      { url: 'https://www.facebook.com/reel/1388997069837932', orientation: 'vertical', poster: '/portfolio/hospitality/fb-1388997069837932.webp' },
      { url: 'https://www.facebook.com/reel/2314771955973273', orientation: 'vertical', poster: '/portfolio/hospitality/fb-2314771955973273.webp' },
    ],
  },
];
/* ---------------------------------------------------------------- */
/* 5. Vehicle shoots                                                  */
/* ---------------------------------------------------------------- */
export const vehicleShowcase: ShowcaseGroup[] = [
  {
    id: 'vehicle-shoots',
    label: 'Vehicle Shoots',
    videos: [
      { url: 'https://www.facebook.com/reel/3130839120639200', orientation: 'vertical', poster: '/portfolio/vehicle/fb-3130839120639200.webp' },
      { url: 'https://www.facebook.com/reel/1620837409746869', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1620837409746869.webp' },
      { url: 'https://www.facebook.com/reel/1010032228118674', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1010032228118674.webp' },
      { url: 'https://www.facebook.com/reel/1562767711880645', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1562767711880645.webp' },
      { url: 'https://www.facebook.com/reel/3399695420197531', orientation: 'vertical', poster: '/portfolio/vehicle/fb-3399695420197531.webp' },
      { url: 'https://www.facebook.com/reel/1998105404228313', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1998105404228313.webp' },
      { url: 'https://www.facebook.com/reel/1891064634885907', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1891064634885907.webp' },
      { url: 'https://www.facebook.com/reel/976848128130108', orientation: 'vertical', poster: '/portfolio/vehicle/fb-976848128130108.webp' },
      { url: 'https://www.facebook.com/reel/1284979053146176', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1284979053146176.webp' },
      { url: 'https://www.facebook.com/reel/1303649955285117', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1303649955285117.webp' },
      { url: 'https://www.facebook.com/reel/1239828748227434', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1239828748227434.webp' },
      { url: 'https://www.facebook.com/reel/2064297054489016', orientation: 'vertical', poster: '/portfolio/vehicle/fb-2064297054489016.webp' },
      { url: 'https://www.facebook.com/reel/1470893550895297', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1470893550895297.webp' },
      { url: 'https://www.facebook.com/reel/1952716348737576', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1952716348737576.webp' },
      { url: 'https://www.facebook.com/reel/2278537869600919', orientation: 'vertical', poster: '/portfolio/vehicle/fb-2278537869600919.webp' },
      { url: 'https://www.facebook.com/reel/1931657904177828', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1931657904177828.webp' },
      { url: 'https://www.facebook.com/reel/1430219889128079', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1430219889128079.webp' },
      { url: 'https://www.facebook.com/reel/1427386422636518', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1427386422636518.webp' },
      { url: 'https://www.facebook.com/reel/1552288369715245', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1552288369715245.webp' },
      { url: 'https://www.facebook.com/reel/2371976726965540', orientation: 'vertical', poster: '/portfolio/vehicle/fb-2371976726965540.webp' },
      { url: 'https://www.facebook.com/reel/2058876071432266', orientation: 'vertical', poster: '/portfolio/vehicle/fb-2058876071432266.webp' },
      { url: 'https://www.facebook.com/reel/1443861893768644', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1443861893768644.webp' },
      { url: 'https://www.facebook.com/reel/1647181210521090', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1647181210521090.webp' },
      { url: 'https://www.facebook.com/reel/1705493361230036', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1705493361230036.webp' },
      { url: 'https://www.facebook.com/reel/1695600232280667', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1695600232280667.webp' },
      { url: 'https://www.facebook.com/reel/1818506702903633', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1818506702903633.webp' },
      { url: 'https://www.facebook.com/reel/2408225679584498', orientation: 'vertical', poster: '/portfolio/vehicle/fb-2408225679584498.webp' },
      { url: 'https://www.facebook.com/reel/1483512520341084', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1483512520341084.webp' },
      { url: 'https://www.facebook.com/reel/1690214075795335', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1690214075795335.webp' },
      { url: 'https://www.facebook.com/reel/2000630180615275', orientation: 'vertical', poster: '/portfolio/vehicle/fb-2000630180615275.webp' },
      { url: 'https://www.facebook.com/reel/1766422371109042', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1766422371109042.webp' },
      { url: 'https://www.facebook.com/reel/1456216389504585', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1456216389504585.webp' },
      { url: 'https://www.facebook.com/reel/1491855112329684', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1491855112329684.webp' },
    ],
  },
];

/* ---------------------------------------------------------------- */
/* 4. Video production                                                */
/* ---------------------------------------------------------------- */
export const videoProductionShowcase: ShowcaseGroup[] = [
  {
    id: 'brand-introduction',
    label: 'Brand Introduction Videos',
    videos: [
      { url: 'https://www.facebook.com/reel/27033718162944697', orientation: 'vertical', poster: '/portfolio/video-production/fb-27033718162944697.webp' },
      { url: 'https://www.facebook.com/reel/1210756567972391', orientation: 'vertical', poster: '/portfolio/video-production/fb-1210756567972391.webp' },
      { url: 'https://www.facebook.com/reel/28831583439835399', orientation: 'vertical', poster: '/portfolio/video-production/fb-28831583439835399.webp' },
      { url: 'https://www.facebook.com/reel/1303649955285117', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1303649955285117.webp' },
      { url: 'https://www.facebook.com/reel/1058427193800072', orientation: 'vertical', poster: '/portfolio/sellx-computer/reel-cover-thumb.webp' },
      { url: 'https://www.facebook.com/reel/1697100225046865', orientation: 'vertical', poster: '/portfolio/video-production/fb-1697100225046865.webp' },
      { url: 'https://www.facebook.com/reel/1891064634885907', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1891064634885907.webp' },
      { url: 'https://www.facebook.com/reel/1953631969146057', orientation: 'vertical', poster: '/portfolio/video-production/fb-1953631969146057.webp' },
      { url: 'https://www.facebook.com/reel/1000204556143463', orientation: 'vertical', poster: '/portfolio/video-production/fb-1000204556143463.webp' },
      { url: 'https://www.facebook.com/reel/3399695420197531', orientation: 'vertical', poster: '/portfolio/vehicle/fb-3399695420197531.webp' },
      { url: 'https://www.facebook.com/reel/1537583284590007', orientation: 'vertical', poster: '/portfolio/video-production/fb-1537583284590007.webp' },
      { url: 'https://www.facebook.com/reel/1013264731099557', orientation: 'vertical', poster: '/portfolio/video-production/fb-1013264731099557.webp' },
      { url: 'https://www.facebook.com/reel/2477151806083165', orientation: 'vertical', poster: '/portfolio/video-production/fb-2477151806083165.webp' },
      { url: 'https://www.facebook.com/reel/828509703619034', orientation: 'vertical', poster: '/portfolio/video-production/fb-828509703619034.webp' },
      { url: 'https://www.facebook.com/reel/1439691511295910', orientation: 'vertical', poster: '/portfolio/video-production/fb-1439691511295910.webp' },
      { url: 'https://www.facebook.com/reel/1952716348737576', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1952716348737576.webp' },
      { url: 'https://www.facebook.com/reel/1998105404228313', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1998105404228313.webp' },
      { url: 'https://www.facebook.com/reel/1560545352193575', orientation: 'vertical', poster: '/portfolio/video-production/fb-1560545352193575.webp' },
      { url: 'https://www.facebook.com/reel/1775177263612072', orientation: 'vertical', poster: '/portfolio/video-production/fb-1775177263612072.webp' },
      { url: 'https://www.facebook.com/reel/1790180172007903', orientation: 'vertical', poster: '/portfolio/video-production/fb-1790180172007903.webp' },
      { url: 'https://www.facebook.com/reel/1279883665200885', orientation: 'vertical', poster: '/portfolio/video-production/fb-1279883665200885.webp' },
      { url: 'https://www.facebook.com/reel/1372729380984519', orientation: 'vertical', poster: '/portfolio/video-production/fb-1372729380984519.webp' },
      { url: 'https://www.facebook.com/reel/884223253958582', orientation: 'vertical', poster: '/portfolio/video-production/fb-884223253958582.webp' },
      { url: 'https://www.facebook.com/reel/1188946253836513', orientation: 'vertical', poster: '/portfolio/video-production/fb-1188946253836513.webp' },
      { url: 'https://www.facebook.com/reel/1812294487566189', orientation: 'vertical', poster: '/portfolio/video-production/fb-1812294487566189.webp' },
      { url: 'https://www.facebook.com/reel/1977086146294313', orientation: 'vertical', poster: '/portfolio/video-production/fb-1977086146294313.webp' },
    ],
  },
  {
    id: 'promotional',
    label: 'Promotional Videos',
    videos: [
      { url: 'https://www.facebook.com/reel/1409214427274882', orientation: 'vertical', poster: '/portfolio/video-production/fb-1409214427274882.webp' },
      { url: 'https://www.facebook.com/reel/26137577625843133', orientation: 'vertical', poster: '/portfolio/video-production/fb-26137577625843133.webp' },
      { url: 'https://www.facebook.com/reel/4371872299744989', orientation: 'vertical', poster: '/portfolio/video-production/fb-4371872299744989.webp' },
      { url: 'https://www.facebook.com/reel/1087426007688773', orientation: 'vertical', poster: '/portfolio/video-production/fb-1087426007688773.webp' },
      { url: 'https://www.facebook.com/reel/28557900833832710', orientation: 'vertical', poster: '/portfolio/video-production/fb-28557900833832710.webp' },
      { url: 'https://www.facebook.com/reel/1541046643877081', orientation: 'vertical', poster: '/portfolio/video-production/fb-1541046643877081.webp' },
      { url: 'https://www.facebook.com/reel/1733197451266956', orientation: 'vertical', poster: '/portfolio/video-production/fb-1733197451266956.webp' },
      { url: 'https://www.facebook.com/reel/1893356054969580', orientation: 'vertical', poster: '/portfolio/video-production/fb-1893356054969580.webp' },
      { url: 'https://www.facebook.com/reel/1416482556665932', orientation: 'vertical', poster: '/portfolio/video-production/fb-1416482556665932.webp' },
      { url: 'https://www.facebook.com/reel/2050941382306209', orientation: 'vertical', poster: '/portfolio/video-production/fb-2050941382306209.webp' },
      { url: 'https://www.facebook.com/reel/1503287384100943', orientation: 'vertical', poster: '/portfolio/short-videos/fb-1503287384100943.webp' },
      { url: 'https://www.facebook.com/reel/28365686689708675', orientation: 'vertical', poster: '/portfolio/video-production/fb-28365686689708675.webp' },
      { url: 'https://www.facebook.com/reel/1737867443949643', orientation: 'vertical', poster: '/portfolio/video-production/fb-1737867443949643.webp' },
      { url: 'https://www.facebook.com/reel/1155395550786018', orientation: 'vertical', poster: '/portfolio/video-production/fb-1155395550786018.webp' },
      { url: 'https://www.facebook.com/reel/1606535890732271', orientation: 'vertical', poster: '/portfolio/video-production/fb-1606535890732271.webp' },
      { url: 'https://www.facebook.com/reel/1105577172437227', orientation: 'vertical', poster: '/portfolio/video-production/fb-1105577172437227.webp' },
      { url: 'https://www.facebook.com/reel/2277425679674712', orientation: 'vertical', poster: '/portfolio/video-production/fb-2277425679674712.webp' },
      { url: 'https://www.facebook.com/reel/1656029999499567', orientation: 'vertical', poster: '/portfolio/video-production/fb-1656029999499567.webp' },
      { url: 'https://www.facebook.com/reel/1442558547850793', orientation: 'vertical', poster: '/portfolio/video-production/fb-1442558547850793.webp' },
      { url: 'https://www.facebook.com/reel/2403745263733033', orientation: 'vertical', poster: '/portfolio/video-production/fb-2403745263733033.webp' },
      { url: 'https://www.facebook.com/reel/1193013289856182', orientation: 'vertical', poster: '/portfolio/video-production/fb-1193013289856182.webp' },
      { url: 'https://www.facebook.com/reel/1632840081361626', orientation: 'vertical', poster: '/portfolio/video-production/fb-1632840081361626.webp' },
      { url: 'https://www.facebook.com/reel/2233193710511811', orientation: 'vertical', poster: '/portfolio/video-production/fb-2233193710511811.webp' },
      { url: 'https://www.facebook.com/reel/2501638806955462', orientation: 'vertical', poster: '/portfolio/video-production/fb-2501638806955462.webp' },
      { url: 'https://www.facebook.com/reel/1579888469949656', orientation: 'vertical', poster: '/portfolio/video-production/fb-1579888469949656.webp' },
      { url: 'https://www.facebook.com/reel/2501095510352677', orientation: 'vertical', poster: '/portfolio/video-production/fb-2501095510352677.webp' },
      { url: 'https://www.facebook.com/reel/1727541792235515', orientation: 'vertical', poster: '/portfolio/video-production/fb-1727541792235515.webp' },
    ],
  },
  {
    id: 'education',
    label: 'Education & Tuition Videos',
    videos: [
      { url: 'https://www.facebook.com/reel/865130376181787', orientation: 'vertical', poster: '/portfolio/video-production/fb-865130376181787.webp' },
      { url: 'https://www.facebook.com/reel/971227312470799', orientation: 'vertical', poster: '/portfolio/video-production/fb-971227312470799.webp' },
      { url: 'https://www.facebook.com/reel/2462509870841868', orientation: 'vertical', poster: '/portfolio/video-production/fb-2462509870841868.webp' },
      { url: 'https://www.facebook.com/reel/2101775160449702', orientation: 'vertical', poster: '/portfolio/video-production/fb-2101775160449702.webp' },
      { url: 'https://www.facebook.com/reel/889696794007709', orientation: 'vertical', poster: '/portfolio/video-production/fb-889696794007709.webp' },
      { url: 'https://www.facebook.com/reel/3356407154521932', orientation: 'vertical', poster: '/portfolio/video-production/fb-3356407154521932.webp' },
      { url: 'https://www.facebook.com/reel/1021412807246609', orientation: 'vertical', poster: '/portfolio/video-production/fb-1021412807246609.webp' },
      { url: 'https://www.facebook.com/reel/1033613182529099', orientation: 'vertical', poster: '/portfolio/video-production/fb-1033613182529099.webp' },
      { url: 'https://www.facebook.com/reel/1051413563876773', orientation: 'vertical', poster: '/portfolio/video-production/fb-1051413563876773.webp' },
      { url: 'https://www.facebook.com/reel/1781001763276730', orientation: 'vertical', poster: '/portfolio/video-production/fb-1781001763276730.webp' },
      { url: 'https://www.facebook.com/reel/1302266315407399', orientation: 'vertical', poster: '/portfolio/video-production/fb-1302266315407399.webp' },
      { url: 'https://www.facebook.com/reel/1500637655170707', orientation: 'vertical', poster: '/portfolio/video-production/fb-1500637655170707.webp' },
      { url: 'https://www.facebook.com/reel/2038462593696477', orientation: 'vertical', poster: '/portfolio/video-production/fb-2038462593696477.webp' },
      { url: 'https://www.facebook.com/reel/3385753198253393', orientation: 'vertical', poster: '/portfolio/video-production/fb-3385753198253393.webp' },
      { url: 'https://www.facebook.com/reel/2151989785551608', orientation: 'vertical', poster: '/portfolio/video-production/fb-2151989785551608.webp' },
      { url: 'https://www.facebook.com/reel/2249511382501813', orientation: 'vertical', poster: '/portfolio/video-production/fb-2249511382501813.webp' },
      { url: 'https://www.facebook.com/reel/1530726225380609', orientation: 'vertical', poster: '/portfolio/video-production/fb-1530726225380609.webp' },
      { url: 'https://www.facebook.com/reel/1406922014678769', orientation: 'vertical', poster: '/portfolio/video-production/fb-1406922014678769.webp' },
      { url: 'https://www.facebook.com/reel/1148683568006078', orientation: 'vertical', poster: '/portfolio/video-production/fb-1148683568006078.webp' },
      { url: 'https://www.facebook.com/reel/3051713751852898', orientation: 'vertical', poster: '/portfolio/video-production/fb-3051713751852898.webp' },
      { url: 'https://www.facebook.com/reel/1904909123506454', orientation: 'vertical', poster: '/portfolio/video-production/fb-1904909123506454.webp' },
      { url: 'https://www.facebook.com/reel/2824964867874567', orientation: 'vertical', poster: '/portfolio/video-production/fb-2824964867874567.webp' },
      { url: 'https://www.facebook.com/reel/2266777444098633', orientation: 'vertical', poster: '/portfolio/video-production/fb-2266777444098633.webp' },
    ],
  },
  {
    id: 'trending',
    label: 'Trending Content',
    videos: [
      { url: 'https://www.facebook.com/reel/2469571427120698', orientation: 'vertical', poster: '/portfolio/video-production/fb-2469571427120698.webp' },
      { url: 'https://www.facebook.com/reel/955607564097292', orientation: 'vertical', poster: '/portfolio/video-production/fb-955607564097292.webp' },
      { url: 'https://www.facebook.com/reel/1620837409746869', orientation: 'vertical', poster: '/portfolio/vehicle/fb-1620837409746869.webp' },
      { url: 'https://www.facebook.com/reel/2137629730462333', orientation: 'vertical', poster: '/portfolio/video-production/fb-2137629730462333.webp' },
      { url: 'https://www.facebook.com/reel/897165609668031', orientation: 'vertical', poster: '/portfolio/short-videos/fb-897165609668031.webp' },
      { url: 'https://www.facebook.com/reel/2204530610095055', orientation: 'vertical', poster: '/portfolio/video-production/fb-2204530610095055.webp' },
    ],
  },
  {
    id: 'voice-over',
    label: 'Voice-Over Videos',
    videos: [
      { url: 'https://www.facebook.com/reel/1330083932654427', orientation: 'vertical', poster: '/portfolio/video-production/fb-1330083932654427.webp' },
      { url: 'https://www.facebook.com/reel/39009496052030976', orientation: 'vertical', poster: '/portfolio/video-production/fb-39009496052030976.webp' },
      { url: 'https://www.facebook.com/reel/1894371995254529', orientation: 'vertical', poster: '/portfolio/video-production/fb-1894371995254529.webp' },
      { url: 'https://www.facebook.com/reel/1353020103566893', orientation: 'vertical', poster: '/portfolio/video-production/fb-1353020103566893.webp' },
      { url: 'https://www.facebook.com/reel/1157311097100379', orientation: 'vertical', poster: '/portfolio/video-production/fb-1157311097100379.webp' },
      { url: 'https://www.facebook.com/reel/1447602853953007', orientation: 'vertical', poster: '/portfolio/video-production/fb-1447602853953007.webp' },
      { url: 'https://www.facebook.com/reel/2426211677787070', orientation: 'vertical', poster: '/portfolio/video-production/fb-2426211677787070.webp' },
      { url: 'https://www.facebook.com/reel/939933345087681', orientation: 'vertical', poster: '/portfolio/video-production/fb-939933345087681.webp' },
      { url: 'https://www.facebook.com/reel/1122041130599761', orientation: 'vertical', poster: '/portfolio/video-production/fb-1122041130599761.webp' },
      { url: 'https://www.facebook.com/reel/2491392987951005', orientation: 'vertical', poster: '/portfolio/video-production/fb-2491392987951005.webp' },
      { url: 'https://www.facebook.com/reel/1264590662543754', orientation: 'vertical', poster: '/portfolio/video-production/fb-1264590662543754.webp' },
      { url: 'https://www.facebook.com/reel/2304011200172552', orientation: 'vertical', poster: '/portfolio/video-production/fb-2304011200172552.webp' },
      { url: 'https://www.facebook.com/reel/1184367007509019', orientation: 'vertical', poster: '/portfolio/video-production/fb-1184367007509019.webp' },
      { url: 'https://www.facebook.com/reel/1096515406304092', orientation: 'vertical', poster: '/portfolio/video-production/fb-1096515406304092.webp' },
    ],
  },
];

/* ---------------------------------------------------------------- */
/* 6. Street interviews                                               */
/* ---------------------------------------------------------------- */
export const streetInterviewShowcase: ShowcaseGroup[] = [
  {
    id: 'street-interviews',
    label: 'Street Interviews',
    videos: [
      { url: 'https://www.facebook.com/reel/1007962955345558', orientation: 'vertical', poster: '/portfolio/street-interviews/fb-1007962955345558.webp' },
      { url: 'https://www.facebook.com/reel/933162993118201', orientation: 'vertical', poster: '/portfolio/street-interviews/fb-933162993118201.webp' },
      { url: 'https://www.facebook.com/reel/1016563011448804', orientation: 'vertical', poster: '/portfolio/street-interviews/fb-1016563011448804.webp' },
      { url: 'https://www.facebook.com/reel/1865795080983612', orientation: 'vertical', poster: '/portfolio/street-interviews/fb-1865795080983612.webp' },
      { url: 'https://www.facebook.com/reel/4509235375959040', orientation: 'vertical', poster: '/portfolio/street-interviews/fb-4509235375959040.webp' },
      { url: 'https://www.facebook.com/reel/1531709305031526', orientation: 'vertical', poster: '/portfolio/street-interviews/fb-1531709305031526.webp' },
      { url: 'https://www.facebook.com/reel/999360192878785', orientation: 'vertical', poster: '/portfolio/street-interviews/fb-999360192878785.webp' },
      { url: 'https://www.facebook.com/reel/1463081798841567', orientation: 'vertical', poster: '/portfolio/street-interviews/fb-1463081798841567.webp' },
      { url: 'https://www.facebook.com/reel/2142750873251663', orientation: 'vertical', poster: '/portfolio/street-interviews/fb-2142750873251663.webp' },
      { url: 'https://www.facebook.com/reel/1012188278383019', orientation: 'vertical', poster: '/portfolio/street-interviews/fb-1012188278383019.webp' },
    ],
  },
];

/* ---------------------------------------------------------------- */
/* 7. Short videos                                                    */
/* ---------------------------------------------------------------- */
export const shortVideoShowcase: ShowcaseGroup[] = [
  {
    id: 'short-videos',
    label: 'Short Videos',
    videos: [
      { url: 'https://www.facebook.com/reel/897165609668031', orientation: 'vertical', poster: '/portfolio/short-videos/fb-897165609668031.webp' },
      { url: 'https://www.facebook.com/reel/1891244585608734', orientation: 'vertical', poster: '/portfolio/short-videos/fb-1891244585608734.webp' },
      { url: 'https://www.facebook.com/reel/1195250719370109', orientation: 'vertical', poster: '/portfolio/short-videos/fb-1195250719370109.webp' },
      { url: 'https://www.facebook.com/reel/1206885758006292', orientation: 'vertical', poster: '/portfolio/short-videos/fb-1206885758006292.webp' },
      { url: 'https://www.facebook.com/reel/1503287384100943', orientation: 'vertical', poster: '/portfolio/short-videos/fb-1503287384100943.webp' },
      { url: 'https://www.facebook.com/reel/1402712451335571', orientation: 'vertical', poster: '/portfolio/short-videos/fb-1402712451335571.webp' },
      { url: 'https://www.facebook.com/reel/545162191622507', orientation: 'vertical', poster: '/portfolio/short-videos/fb-545162191622507.webp' },
      { url: 'https://www.facebook.com/reel/851199933637928', orientation: 'vertical', poster: '/portfolio/short-videos/fb-851199933637928.webp' },
      { url: 'https://www.facebook.com/reel/873831724674968', orientation: 'vertical', poster: '/portfolio/short-videos/fb-873831724674968.webp' },
    ],
  },
];

/** Services whose tab shows videos grouped by type (portfolio: 'showcase'), by service id. */
export const showcases: Record<string, ShowcaseGroup[]> = {
  hospitality: hospitalityShowcase,
  'video-production': videoProductionShowcase,
  vehicle: vehicleShowcase,
  'street-interviews': streetInterviewShowcase,
  'short-videos': shortVideoShowcase,
};

/* ---------------------------------------------------------------- */
/* Client projects                                                    */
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
  { id: 'fb-1641550371319213', category: 'social-media', image: { src: '/portfolio/design/fb-1641550371319213.webp', thumb: '/portfolio/design/fb-1641550371319213-thumb.webp', alt: 'Social media post design', width: 394, height: 519 } },
  { id: 'fb-1643118151162435', category: 'social-media', image: { src: '/portfolio/design/fb-1643118151162435.webp', thumb: '/portfolio/design/fb-1643118151162435-thumb.webp', alt: 'Social media post design', width: 480, height: 525 } },
  { id: 'fb-1548677267273191', category: 'social-media', image: { src: '/portfolio/design/fb-1548677267273191.webp', thumb: '/portfolio/design/fb-1548677267273191-thumb.webp', alt: 'Social media post design', width: 526, height: 526 } },
  { id: 'fb-1604868664990758', category: 'banners', image: { src: '/portfolio/design/fb-1604868664990758.webp', thumb: '/portfolio/design/fb-1604868664990758-thumb.webp', alt: 'Banner design', width: 747, height: 280 } },
  { id: 'fb-1640329284778029', category: 'social-media', image: { src: '/portfolio/design/fb-1640329284778029.webp', thumb: '/portfolio/design/fb-1640329284778029-thumb.webp', alt: 'Social media post design', width: 526, height: 526 } },
  { id: 'fb-1641282218016069', category: 'social-media', image: { src: '/portfolio/design/fb-1641282218016069.webp', thumb: '/portfolio/design/fb-1641282218016069-thumb.webp', alt: 'Social media post design', width: 526, height: 526 } },
  { id: 'fb-122141274867481097', category: 'social-media', image: { src: '/portfolio/design/fb-122141274867481097.webp', thumb: '/portfolio/design/fb-122141274867481097-thumb.webp', alt: 'Social media post design', width: 403, height: 504 } },
  { id: 'fb-122141729505481097', category: 'social-media', image: { src: '/portfolio/design/fb-122141729505481097.webp', thumb: '/portfolio/design/fb-122141729505481097-thumb.webp', alt: 'Social media post design', width: 480, height: 525 } },
  { id: 'fb-122144022357022415', category: 'social-media', image: { src: '/portfolio/design/fb-122144022357022415.webp', thumb: '/portfolio/design/fb-122144022357022415-thumb.webp', alt: 'Social media post design', width: 526, height: 526 } },
  { id: 'fb-122143962927022415', category: 'social-media', image: { src: '/portfolio/design/fb-122143962927022415.webp', thumb: '/portfolio/design/fb-122143962927022415-thumb.webp', alt: 'Social media post design', width: 526, height: 526 } },
  { id: 'fb-122142671721022415', category: 'social-media', image: { src: '/portfolio/design/fb-122142671721022415.webp', thumb: '/portfolio/design/fb-122142671721022415-thumb.webp', alt: 'Social media post design', width: 526, height: 526 } },
  { id: 'fb-122139821385022415', category: 'social-media', image: { src: '/portfolio/design/fb-122139821385022415.webp', thumb: '/portfolio/design/fb-122139821385022415-thumb.webp', alt: 'Social media post design', width: 394, height: 506 } },
  { id: 'fb-122140398147022415', category: 'social-media', image: { src: '/portfolio/design/fb-122140398147022415.webp', thumb: '/portfolio/design/fb-122140398147022415-thumb.webp', alt: 'Social media post design', width: 403, height: 504 } },
  { id: 'fb-1835725221893801', category: 'social-media', image: { src: '/portfolio/design/fb-1835725221893801.webp', thumb: '/portfolio/design/fb-1835725221893801-thumb.webp', alt: 'Social media post design', width: 394, height: 524 } },
  { id: 'fb-1840422261424097', category: 'social-media', image: { src: '/portfolio/design/fb-1840422261424097.webp', thumb: '/portfolio/design/fb-1840422261424097-thumb.webp', alt: 'Social media post design', width: 403, height: 504 } },
  { id: 'fb-1852553173544339', category: 'menus', image: { src: '/portfolio/design/fb-1852553173544339.webp', thumb: '/portfolio/design/fb-1852553173544339-thumb.webp', alt: 'Menu design', width: 384, height: 480 } },
  { id: 'fb-1860224682777188', category: 'social-media', image: { src: '/portfolio/design/fb-1860224682777188.webp', thumb: '/portfolio/design/fb-1860224682777188-thumb.webp', alt: 'Social media post design', width: 403, height: 504 } },
  { id: 'new-year-fire-fest-post', category: 'social-media', image: { src: '/portfolio/design/new-year-fire-fest-post.webp', thumb: '/portfolio/design/new-year-fire-fest-post-thumb.webp', alt: 'Social media post design', width: 1024, height: 1280 } },
  { id: 'new-year-gala-buffet-menu', category: 'menus', image: { src: '/portfolio/design/new-year-gala-buffet-menu.webp', thumb: '/portfolio/design/new-year-gala-buffet-menu-thumb.webp', alt: 'Menu design', width: 850, height: 2000 } },
  { id: 'luxury-villas-flyer', category: 'posters-flyers', image: { src: '/portfolio/design/luxury-villas-flyer.webp', thumb: '/portfolio/design/luxury-villas-flyer-thumb.webp', alt: 'Poster design', width: 850, height: 2000 } },
  { id: 'three-villas-flyer', category: 'posters-flyers', image: { src: '/portfolio/design/three-villas-flyer.webp', thumb: '/portfolio/design/three-villas-flyer-thumb.webp', alt: 'Poster design', width: 1080, height: 1515 } },
  { id: 'luxury-villas-poster', category: 'posters-flyers', image: { src: '/portfolio/design/luxury-villas-poster.webp', thumb: '/portfolio/design/luxury-villas-poster-thumb.webp', alt: 'Poster design', width: 1080, height: 1515 } },
  { id: 'christmas-party-set-menu', category: 'menus', image: { src: '/portfolio/design/christmas-party-set-menu.webp', thumb: '/portfolio/design/christmas-party-set-menu-thumb.webp', alt: 'Menu design', width: 849, height: 2000 } },
  { id: 'bike-happy-customer-post', category: 'social-media', image: { src: '/portfolio/design/bike-happy-customer-post.webp', thumb: '/portfolio/design/bike-happy-customer-post-thumb.webp', alt: 'Social media post design', width: 1200, height: 1500 } },
  { id: 'bike-model-launch-post', category: 'social-media', image: { src: '/portfolio/design/bike-model-launch-post.webp', thumb: '/portfolio/design/bike-model-launch-post-thumb.webp', alt: 'Social media post design', width: 1254, height: 1254 } },
  { id: 'electric-scooter-post', category: 'social-media', image: { src: '/portfolio/design/electric-scooter-post.webp', thumb: '/portfolio/design/electric-scooter-post-thumb.webp', alt: 'Social media post design', width: 922, height: 1152 } },
  { id: 'electric-scooter-coming-soon', category: 'social-media', image: { src: '/portfolio/design/electric-scooter-coming-soon.webp', thumb: '/portfolio/design/electric-scooter-coming-soon-thumb.webp', alt: 'Social media post design', width: 1440, height: 1441 } },
  { id: 'mothers-day-post', category: 'social-media', image: { src: '/portfolio/design/mothers-day-post.webp', thumb: '/portfolio/design/mothers-day-post-thumb.webp', alt: 'Social media post design', width: 1254, height: 1254 } },
  { id: 'sales-vacancy-post', category: 'social-media', image: { src: '/portfolio/design/sales-vacancy-post.webp', thumb: '/portfolio/design/sales-vacancy-post-thumb.webp', alt: 'Social media post design', width: 1440, height: 1800 } },
  { id: 'vesak-greeting-post', category: 'social-media', image: { src: '/portfolio/design/vesak-greeting-post.webp', thumb: '/portfolio/design/vesak-greeting-post-thumb.webp', alt: 'Social media post design', width: 1254, height: 1254 } },
];
