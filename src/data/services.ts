import type { Service } from './types';

/**
 * Services, in display order. Card numbers, ticker, form chips and
 * portfolio tabs are all generated from this list.
 */
export const services: Service[] = [
  {
    id: 'grand-openings',
    enabled: true,
    name: 'Grand Opening Coverage',
    short: 'Grand Openings',
    description: 'Photo and video coverage of your opening day, edited into reels and galleries for your pages.',
    art: 'ribbon',
    portfolio: 'events',
  },
  {
    id: 'photography',
    enabled: true,
    name: 'Photography & Photo Shoots',
    short: 'Photography',
    description: 'Birthdays, preschool events, anniversaries, graduations and other occasions, delivered as full galleries.',
    art: 'camera',
    portfolio: 'photo-events',
  },
  {
    id: 'hospitality',
    enabled: true,
    name: 'Restaurant & Hospitality Promotions',
    short: 'Hospitality Promos',
    description: 
      'Professional architectural photography and cinematic promotional videos for cafés, restaurants, hotels and villas, showcasing every space, detail and experience to attract more customers.',
    art: 'cup',
    /** Shown as Hotels & Villas and Restaurants & Cafés, without business names (hospitalityShowcase). */
    portfolio: 'showcase',
  },
  {
    id: 'video-production',
    enabled: true,
    name: 'Video Production',
    short: 'Video Production',
    description: 
      'Creative and high-quality promotional video production for brands and businesses, bringing your products, services and brand story to life through engaging visual storytelling.',
    art: 'clapper',
    /** Videos from videoProductionShowcase; the tags still list the clients. */
    portfolio: 'showcase',
    clientCategory: 'video-production',
  },
  {
    id: 'vehicle',
    enabled: true,
    name: 'Vehicle Video Shoots',
    short: 'Vehicle Shoots',
    description: 
      'Professional cinematic vehicle photography and video shoots for vehicle sellers, dealerships and automotive businesses, showcasing every vehicle with stunning visuals that attract potential buyers.',
    art: 'car',
    /** Videos from vehicleShowcase; the tags still list the vehicle clients. */
    portfolio: 'showcase',
    clientCategory: 'vehicle',
  },
  {
    id: 'street-interviews',
    enabled: true,
    name: 'Street Interviews',
    short: 'Street Interviews',
    description:
      'Street interview videos filmed on location, putting your brand’s questions to people on the street for engaging, shareable social media content.',
    art: 'mic',
    /** Videos from streetInterviewShowcase in portfolio.ts. */
    portfolio: 'showcase',
  },
  {
    id: 'short-videos',
    enabled: true,
    name: 'Short Videos & Creative Productions',
    short: 'Short Videos',
    description: 'Short-form vertical videos and creative productions for social media.',
    art: 'phone',
    /** Videos from shortVideoShowcase; the tags still list the clients. */
    portfolio: 'showcase',
    clientCategory: 'short-videos',
  },
  {
    id: 'graphic-design',
    enabled: true,
    name: 'Graphic Design',
    short: 'Graphic Design',
    description: 'Graphic design for brands and businesses.',
    art: 'pen',
    portfolio: 'design',
  },
];

export const activeServices = services.filter((s) => s.enabled && s.name.trim() !== '');
