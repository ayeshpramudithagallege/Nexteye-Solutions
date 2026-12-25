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
    'Grand opening coverage, event photography, promotional and vehicle videos, short-form content, graphic design and street interviews, across Sri Lanka since 2020.',
  aboutText:
    'NextEye Solutions is a digital marketing studio based in Sri Lanka. Since 2020 we have been filming grand openings, photographing events and producing videos and designs for restaurants, villas, shops and vehicle dealers, so local brands can reach the next level.',
  /** Words in aboutText to highlight in red (matched case-insensitively, punctuation ignored). */
  aboutHighlight: ['reach', 'the', 'next', 'level'],
  /**
   * How a project runs. Generic on purpose: edit to match how you actually work.
   */
  process: [
    { title: 'Brief', text: 'Tell us about the event, venue or product, the date, and where the content will be posted.' },
    { title: 'Shoot', text: 'We capture photos and video on location, on the day.' },
    { title: 'Edit', text: 'Footage becomes reels, promotional videos, photo galleries or designs.' },
    { title: 'Deliver', text: 'You receive the final files, ready to share on your pages.' },
  ],
};
