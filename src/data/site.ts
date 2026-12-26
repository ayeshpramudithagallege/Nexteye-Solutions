import type { SocialLink } from './types';

/**
 * Business details. Verified by the owner, edit here only.
 */
export const business = {
  name: 'NextEye Solutions',
  established: 2020,
  location: 'Sri Lanka',
  locationShort: 'Sri Lanka',
  /** Shown in the About counter as "40+". */
  clientCount: 40,
  email: 'nexteyesolution360@gmail.com',
  /** Local format, as printed on the site. */
  phoneDisplay: '076 206 6866',
  /** International format for tel: and WhatsApp links (Sri Lanka +94, leading 0 dropped). */
  phoneIntl: '+94762066866',
  whatsapp: '94762066866',
  /** Shown in the contact section. Leave empty to hide. */
  address: 'Sri Lanka',
  hours: '8.00 am – 6.00 pm',
  /** Google Maps link for the address. TODO (owner): add when ready. */
  mapsUrl: '',
  owner: { name: 'Nimesh Gallege', role: 'CEO' },
  tagline: 'Build Your Brand. Reach the Next Level.',
  altTagline: 'The Future of Next-Gen Digital Marketing.',
} as const;

/**
 * How videos play. 'link': the card shows the cover and opens the video on the
 * platform in a new tab. 'embed': it plays on the website where the platform allows it.
 */
export const videoPlayback: Record<string, 'link' | 'embed'> = {
  facebook: 'link',
  tiktok: 'link',
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/**
 * Social profiles, confirmed by the owner. Links with an empty url are hidden automatically.
 */
export const socials: SocialLink[] = [
  { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@nexteye.solutions' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61580672468627' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/nexteyesolutions' },
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@nexteye-h9d' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/113523931' },
];

/** Homepage copy. Kept to statements drawn from the business information above. */
export const copy = {
  heroLede:
    'Grand opening coverage, event photography, promotional and vehicle videos, short-form content, graphic design, street interviews and websites, across Sri Lanka since 2020.',
  aboutText:
    'NextEye Solutions is a digital marketing studio based in Sri Lanka. Since 2020 we have been filming grand openings, photographing events and producing videos and designs for restaurants, villas, shops and vehicle dealers, so local brands can reach the next level.',
  /** Words in aboutText to highlight in red (matched case-insensitively, punctuation ignored). */
  aboutHighlight: ['reach', 'the', 'next', 'level'],
  /** How we work: the four steps shown in section 04, in order. */
  process: [
    {
      title: 'Discover',
      text: 'We start with a face-to-face or online meeting to understand your business, goals, target audience, current challenges and expectations. This helps us gain a clear picture of your brand and its potential.',
    },
    {
      title: 'Strategise',
      text: 'Based on your requirements, we develop the most suitable growth strategy for your business. We present a tailored content plan and marketing proposal outlining our recommended approach, deliverables and objectives.',
    },
    {
      title: 'Execute',
      text: 'Once the proposal is approved, our team gets to work. We assign a dedicated team to your business and begin implementing the agreed marketing strategy, from content creation to campaign management and digital execution.',
    },
    {
      title: 'Analyse & Grow',
      text: 'At the end of each month, we provide a detailed performance report highlighting completed activities, achieved targets, campaign results, audience growth and key performance insights. We use these insights to refine our strategy and plan the next steps for continuous growth.',
    },
  ],
};
