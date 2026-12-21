// Sample projects: replace with real case studies (title, meta, stat) when available.
// Artwork is generated SVG so the page ships with no stock imagery.

const R = '#e3141b';

const camGrid = () => {
  let s = '';
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 4; x++) {
      const cx = 60 + x * 95, cy = 70 + y * 100, on = (x * 7 + y * 3) % 5 === 0;
      s += `<rect x="${cx - 38}" y="${cy - 30}" width="76" height="56" rx="4" fill="${on ? R : 'none'}" fill-opacity="${on ? 0.85 : 0}" stroke="#fff" stroke-opacity=".35"/>`;
      s += `<circle cx="${cx + 26}" cy="${cy - 20}" r="3" fill="${on ? '#fff' : R}"/>`;
    }
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
};

const solar = () => {
  let s = '';
  for (let r = 0; r < 7; r++)
    for (let c = 0; c < 5; c++) {
      const x = 20 + c * 76 + r * 14, y = 40 + r * 62;
      s += `<path d="M${x} ${y}h66l12 52h-66z" fill="#0f1a2e" stroke="#7fa2d6" stroke-opacity=".5"/>`;
    }
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#e9b949" opacity=".18"/>${s}<circle cx="340" cy="60" r="40" fill="${R}" opacity=".9"/></svg>`;
};

const network = () => {
  const pts = [[200, 250], [80, 110], [320, 100], [60, 380], [330, 400], [200, 70], [200, 440], [110, 250], [300, 250]];
  let s = '';
  pts.slice(1).forEach(([x, y]) => (s += `<line x1="200" y1="250" x2="${x}" y2="${y}" stroke="#fff" stroke-opacity=".3"/>`));
  pts.forEach(([x, y], i) => (s += `<circle cx="${x}" cy="${y}" r="${i ? 9 : 26}" fill="${i ? '#fff' : R}"/>`));
  for (let i = 1; i < 6; i++) s += `<circle cx="200" cy="250" r="${i * 45}" fill="none" stroke="#fff" stroke-opacity="${0.12 - i * 0.015}"/>`;
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
};

const access = () =>
  `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
    <rect x="110" y="60" width="180" height="380" rx="18" fill="#111" stroke="#fff" stroke-opacity=".25"/>
    <circle cx="200" cy="190" r="70" fill="none" stroke="${R}" stroke-width="3"/>
    ${[18, 30, 42, 54].map((r) => `<path d="M${200 - r} 200a${r} ${r} 0 0 1 ${r * 2} 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>`).join('')}
    <rect x="150" y="320" width="100" height="60" rx="8" fill="${R}"/>
    <text x="200" y="358" text-anchor="middle" font-family="monospace" font-size="16" fill="#fff">ACCESS ✓</text>
  </svg>`;

const web = () =>
  `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
    <rect x="40" y="70" width="320" height="360" rx="14" fill="#f2efe8"/>
    <rect x="40" y="70" width="320" height="34" rx="14" fill="#ddd7ca"/>
    ${[0, 1, 2].map((i) => `<circle cx="${62 + i * 16}" cy="87" r="5" fill="${i ? '#999' : R}"/>`).join('')}
    <rect x="64" y="130" width="180" height="22" rx="4" fill="#0b0b0c"/>
    <rect x="64" y="162" width="130" height="22" rx="4" fill="${R}"/>
    <rect x="64" y="210" width="272" height="110" rx="8" fill="#0b0b0c" opacity=".1"/>
    ${[0, 1, 2].map((i) => `<rect x="${64 + i * 92}" y="338" width="80" height="70" rx="8" fill="#0b0b0c" opacity="${0.75 - i * 0.2}"/>`).join('')}
  </svg>`;

const power = () =>
  `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
    ${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${80 + i * 32} Q 100 ${40 + i * 32} 200 ${80 + i * 32} T 400 ${80 + i * 32}" fill="none" stroke="#fff" stroke-opacity="${0.06 + (i % 4) * 0.04}"/>`).join('')}
    <path d="M220 90 L140 270 H205 L170 420 L270 210 H205 Z" fill="${R}"/>
  </svg>`;

export const projects = [
  { title: 'Retail chain surveillance', meta: 'CCTV · Remote monitoring', tag: 'Commercial', stat: '64', statLabel: 'IP cameras, 1 dashboard', bg: '#17181b', art: camGrid() },
  { title: 'Factory rooftop solar', meta: 'Solar PV · Grid-tie', tag: 'Industrial', stat: '120kW', statLabel: 'Installed capacity', bg: '#1a2030', art: solar() },
  { title: 'Corporate office network', meta: 'Cabling · Wi-Fi · Firewall', tag: 'Office', stat: '300', statLabel: 'Network points', bg: '#121214', art: network() },
  { title: 'Apartment access control', meta: 'Biometric · Intercom', tag: 'Residential', stat: '180', statLabel: 'Residents enrolled', bg: '#2a0a0c', art: access() },
  { title: 'Logistics booking platform', meta: 'Web app · Dashboard', tag: 'Software', stat: '3×', statLabel: 'Faster dispatching', bg: '#c9c2b3', art: web() },
  { title: 'Hospital backup power', meta: 'UPS · Changeover', tag: 'Healthcare', stat: '0s', statLabel: 'Downtime on outage', bg: '#0e0e10', art: power() },
];
