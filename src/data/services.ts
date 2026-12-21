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
    description: 'Promotional videos for cafés, restaurants and villas.',
    art: 'cup',
    portfolio: 'clients',
    clientCategory: 'hospitality',
  },
  {
    id: 'video-production',
    enabled: true,
    name: 'Video Production',
    short: 'Video Production',
    description: 'Promotional video production for brands and businesses.',
    art: 'clapper',
    portfolio: 'clients',
    clientCategory: 'video-production',
  },
  {
    id: 'vehicle',
    enabled: true,
    name: 'Vehicle Video Shoots',
    short: 'Vehicle Shoots',
    description: 'Video shoots for vehicle sellers and auto businesses.',
    art: 'car',
    portfolio: 'clients',
    clientCategory: 'vehicle',
  },
  {
    /**
     * TODO (owner): service name and details still to be confirmed.
     * Fill in name, short and description, then set enabled: true.
     * Clients for it go in portfolio.ts with category: 'additional'.
     */
    id: 'additional',
    enabled: false,
    name: '',
    short: '',
    description: '',
    art: 'star',
    portfolio: 'clients',
    clientCategory: 'additional',
  },
  {
    id: 'short-videos',
    enabled: true,
    name: 'Short Videos & Creative Productions',
    short: 'Short Videos',
    description: 'Short-form vertical videos and creative productions for social media.',
    art: 'phone',
    portfolio: 'clients',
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
