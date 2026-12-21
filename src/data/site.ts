import type { SocialLink } from './types';

/**
 * Business details. Verified by the owner, edit here only.
 */
export const business = {
  name: 'NextEye Solutions',
  established: 2020,
  location: 'Galle / Hikkaduwa, Sri Lanka',
  locationShort: 'Galle · Hikkaduwa',
  email: 'nexteyesolution360@gmail.com',
  /** Local format, as printed on the site. */
  phoneDisplay: '076 206 6866',
  /** International format for tel: and WhatsApp links (Sri Lanka +94, leading 0 dropped). */
  phoneIntl: '+94762066866',
  whatsapp: '94762066866',
  tagline: 'Build Your Brand. Reach the Next Level.',
  altTagline: 'The Future of Next-Gen Digital Marketing.',
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/**
 * Social profiles. Links with an empty url are hidden automatically.
 * TODO (owner): add the official Facebook, Instagram and LinkedIn profile URLs.
 */
export const socials: SocialLink[] = [
  { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@nexteye.solutions' },
  { id: 'facebook', label: 'Facebook', url: '' },
  { id: 'instagram', label: 'Instagram', url: '' },
  { id: 'linkedin', label: 'LinkedIn', url: '' },
];

/** Homepage copy. Kept to statements drawn from the business information above. */
export const copy = {
  heroLede:
    'Grand opening coverage, event photography, promotional and vehicle videos, short-form content and graphic design, from Galle and Hikkaduwa since 2020.',
  aboutText:
    'NextEye Solutions is a digital marketing studio based in Galle and Hikkaduwa, Sri Lanka. Since 2020 we have been filming grand openings, photographing events and producing videos and designs for restaurants, villas, shops and vehicle dealers, so local brands can reach the next level.',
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
