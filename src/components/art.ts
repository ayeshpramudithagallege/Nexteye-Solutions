import type { ArtKey } from '../data/types';

/*
 * Line drawings for the service cards (viewBox 400 x 300).
 * Every stroke draws itself in as the card scrolls into view;
 * elements with stroke="#e3141b" are the red accent.
 */
const R = '#e3141b';

const shapes: Record<ArtKey, string> = {
  // ribbon and scissors: grand openings
  ribbon: `<path d="M30 150 C 110 130, 150 170, 200 150 S 300 130, 370 150"/>
    <path d="M30 166 C 110 146, 150 186, 200 166 S 300 146, 370 166"/>
    <path d="M200 158 C 170 110, 130 120, 150 150 C 160 166, 190 162, 200 158"/>
    <path d="M200 158 C 230 110, 270 120, 250 150 C 240 166, 210 162, 200 158"/>
    <path d="M200 160 L 180 230 M200 160 L 222 232"/>
    <circle cx="282" cy="236" r="16" stroke="${R}"/><circle cx="318" cy="236" r="16" stroke="${R}"/>
    <path d="M292 222 L 340 120 M308 222 L 260 120" stroke="${R}"/>`,
  // camera: photography
  camera: `<rect x="70" y="90" width="260" height="160" rx="18"/>
    <path d="M140 90 L 160 60 H 240 L 260 90"/>
    <circle cx="200" cy="170" r="56"/><circle cx="200" cy="170" r="34" stroke="${R}"/>
    <circle cx="186" cy="156" r="8"/><rect x="280" y="108" width="28" height="16" rx="4"/>
    <path d="M90 76 h 30"/>`,
  // coffee cup and plate: hospitality
  cup: `<ellipse cx="200" cy="250" rx="150" ry="22"/>
    <path d="M120 130 H 260 V 200 C 260 230, 230 244, 190 244 C 150 244, 120 230, 120 200 Z"/>
    <path d="M260 150 C 300 150, 300 200, 258 204"/>
    <path d="M160 110 C 150 90, 172 80, 162 58 M195 110 C 185 90, 207 80, 197 58 M230 110 C 220 90, 242 80, 232 58" stroke="${R}"/>`,
  // clapperboard: video production
  clapper: `<rect x="90" y="120" width="220" height="140" rx="8"/>
    <path d="M90 120 L 300 70 L 310 100 L 98 150"/>
    <path d="M130 110 L 152 140 M175 99 L 197 129 M220 88 L 242 118 M265 77 L 287 107"/>
    <path d="M90 160 H 310"/>
    <path d="M180 190 L 230 214 L 180 238 Z" stroke="${R}"/>`,
  // car profile: vehicle shoots
  car: `<path d="M40 200 V 175 C 40 160, 60 150, 90 146 L 130 110 C 140 100, 160 96, 180 96 H 250 C 270 96, 286 104, 298 116 L 330 146 C 356 150, 362 164, 362 180 V 200 H 320"/>
    <path d="M40 200 H 90 M150 200 H 260"/>
    <circle cx="120" cy="200" r="28"/><circle cx="290" cy="200" r="28"/>
    <path d="M140 140 L 168 112 H 208 V 140 Z M224 112 H 260 L 288 140 H 224 Z"/>
    <path d="M20 240 H 110 M140 254 H 260 M290 240 H 380" stroke="${R}"/>`,
  // star: placeholder service
  star: `<path d="M200 50 L 228 120 L 302 124 L 244 170 L 264 242 L 200 202 L 136 242 L 156 170 L 98 124 L 172 120 Z"/>
    <circle cx="200" cy="150" r="20" stroke="${R}"/>`,
  // vertical phone with play button: short videos
  phone: `<rect x="140" y="30" width="120" height="240" rx="20"/>
    <path d="M180 46 H 220"/>
    <path d="M186 128 L 226 150 L 186 172 Z" stroke="${R}"/>
    <path d="M158 236 H 242"/><path d="M158 236 H 200" stroke="${R}"/>
    <path d="M276 100 C 300 120, 300 180, 276 200 M296 80 C 334 116, 334 184, 296 220"/>`,
  // pen tool and bezier: graphic design
  pen: `<path d="M60 230 C 120 80, 260 260, 340 90"/>
    <rect x="52" y="222" width="16" height="16"/><rect x="332" y="82" width="16" height="16"/>
    <path d="M60 230 L 150 150 M340 90 L 250 170" stroke="${R}"/>
    <circle cx="150" cy="150" r="6" stroke="${R}"/><circle cx="250" cy="170" r="6" stroke="${R}"/>
    <path d="M200 40 L 230 100 L 200 120 L 170 100 Z M200 120 V 140"/>`,
  // browser window with layout blocks and code brackets: websites
  browser: `<rect x="50" y="50" width="300" height="200" rx="14"/>
    <path d="M50 86 H 350"/>
    <circle cx="72" cy="68" r="5" stroke="${R}"/><circle cx="90" cy="68" r="5"/><circle cx="108" cy="68" r="5"/>
    <rect x="74" y="106" width="120" height="70" rx="6"/>
    <path d="M214 112 H 326 M214 134 H 300 M214 156 H 316"/>
    <path d="M74 200 H 180 M74 222 H 150"/>
    <path d="M250 194 L 228 212 L 250 230 M290 194 L 312 212 L 290 230 M278 190 L 262 234" stroke="${R}"/>`,
  // microphone with a speech bubble: street interviews
  mic: `<rect x="160" y="40" width="64" height="110" rx="32"/>
    <path d="M176 76 H 208 M176 96 H 208 M176 116 H 208"/>
    <path d="M140 130 C 140 176, 244 176, 244 130"/>
    <path d="M192 162 V 236 M156 248 H 228"/>
    <path d="M262 64 H 350 a 12 12 0 0 1 12 12 V 124 a 12 12 0 0 1 -12 12 H 300 L 280 156 L 284 136 H 262 a 12 12 0 0 1 -12 -12 V 76 a 12 12 0 0 1 12 -12 Z" stroke="${R}"/>
    <path d="M276 92 H 336 M276 110 H 316"/>`,
};

export const art = (key: ArtKey) =>
  `<svg viewBox="0 0 400 300"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes[key]}</g></svg>`;
