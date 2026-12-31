import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
fs.mkdirSync(PUBLIC_DIR, { recursive: true });

const FONT_SANS_BOLD = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf';
const FONT_SANS = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf';
const FONT_MONO_BOLD = '/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf';
const FONT_MONO = '/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Regular.ttf';

// 1. OpenGraph / Twitter Image: 1200 x 630
const ogArgs = [
  '-size', '1200x630',
  'gradient:#0f172a-#1e293b',
  // Top accent bar (emerald -> indigo)
  '-fill', '#059669', '-draw', 'rectangle 0,0 600,10',
  '-fill', '#4f46e5', '-draw', 'rectangle 600,0 1200,10',
  // Subtle divider lines
  '-stroke', '#334155', '-strokewidth', '1',
  '-draw', 'line 80,140 1120,140',
  '-draw', 'line 80,530 1120,530',
  // Card box drawn before text
  '-fill', '#0b1120', '-stroke', '#334155', '-strokewidth', '2',
  '-draw', 'roundrectangle 80,415 1120,498 12,12',
  '-stroke', 'none',
  // Top wordmark row (baseline-free: NorthWest top-offset)
  '-gravity', 'NorthWest',
  '-font', FONT_SANS_BOLD, '-pointsize', '34',
  '-fill', '#ffffff', '-annotate', '+80+74', 'SizeConverter',
  '-fill', '#34d399', '-annotate', '+314+74', 'Global.com',
  '-gravity', 'NorthEast',
  '-font', FONT_MONO, '-pointsize', '19', '-fill', '#94a3b8',
  '-annotate', '+80+82', '40 Languages · 12 Regions · 36 Brands',
  // Main Headline
  '-gravity', 'NorthWest',
  '-font', FONT_SANS_BOLD, '-pointsize', '58', '-fill', '#ffffff',
  '-annotate', '+80+175', 'Universal Shoe, Clothing',
  '-annotate', '+80+245', '& Brand Size Converter',
  // Subtitle
  '-font', FONT_SANS, '-pointsize', '24', '-fill', '#cbd5e1',
  '-annotate', '+80+330', 'Instant US · UK · EU · CM · JP · CN · AU · IN charts with Fit Intelligence.',
  // Conversion preview card text (vertically centered inside y=415..498)
  '-font', FONT_MONO_BOLD, '-pointsize', '28',
  '-fill', '#e2e8f0', '-annotate', '+116+438', 'US 10',
  '-fill', '#64748b', '-annotate', '+236+438', '=',
  '-fill', '#34d399', '-annotate', '+282+438', 'UK 9',
  '-fill', '#64748b', '-annotate', '+392+438', '·',
  '-fill', '#818cf8', '-annotate', '+434+438', 'EU 44',
  '-fill', '#64748b', '-annotate', '+560+438', '·',
  '-fill', '#e2e8f0', '-annotate', '+600+438', 'JP 28',
  '-fill', '#64748b', '-annotate', '+724+438', '·',
  '-fill', '#e2e8f0', '-annotate', '+764+438', '27.3 cm',
  '-gravity', 'NorthEast',
  '-font', FONT_SANS, '-pointsize', '20', '-fill', '#94a3b8',
  '-annotate', '+116+444', "Men's Shoes",
  // Footer meta (vertically centered between 530..630)
  '-gravity', 'NorthWest',
  '-font', FONT_SANS, '-pointsize', '20', '-fill', '#94a3b8',
  '-annotate', '+80+565', 'Free · Static · No Signup · Printable Family Size Vault',
  '-gravity', 'NorthEast',
  '-font', FONT_MONO, '-pointsize', '20', '-fill', '#34d399',
  '-annotate', '+80+565', 'www.sizeconverterglobal.com',
  path.join(PUBLIC_DIR, 'og-image.png'),
];

// 2. Pinterest Vertical Shoe Size Chart: 1000 x 1500
const menRows = [
  ['6', '5.5', '39', '24.0 cm'],
  ['7', '6', '40', '24.8 cm'],
  ['8', '7', '41', '25.6 cm'],
  ['9', '8', '42.5', '26.5 cm'],
  ['10', '9', '44', '27.3 cm'],
  ['11', '10', '45', '28.2 cm'],
  ['12', '11', '46', '29.0 cm'],
  ['13', '12', '47.5', '29.8 cm'],
  ['14', '13', '48.5', '30.7 cm'],
];

const womenRows = [
  ['5', '2.5', '35', '21.6 cm'],
  ['6', '3.5', '36.5', '22.5 cm'],
  ['7', '4.5', '37.5', '23.4 cm'],
  ['8', '5.5', '39', '24.2 cm'],
  ['9', '6.5', '40', '25.0 cm'],
  ['10', '7.5', '41.5', '25.9 cm'],
  ['11', '8.5', '43', '26.7 cm'],
  ['12', '9.5', '44', '27.6 cm'],
];

const pinArgs = [
  '-size', '1000x1500',
  'xc:#f8fafc',
  // Dark header
  '-fill', '#0f172a', '-draw', 'rectangle 0,0 1000,224',
  '-fill', '#059669', '-draw', 'rectangle 0,224 500,234',
  '-fill', '#4f46e5', '-draw', 'rectangle 500,224 1000,234',
  // Men's card background + border + header + ALL stripes & lines FIRST
  '-fill', '#ffffff', '-stroke', '#cbd5e1', '-strokewidth', '2',
  '-draw', 'roundrectangle 64,312 936,808 12,12',
  '-stroke', 'none',
  '-fill', '#0f172a', '-draw', 'rectangle 64,312 936,366',
];

menRows.forEach((_, i) => {
  const y = 366 + i * 49;
  if (i % 2 === 1) {
    pinArgs.push('-fill', '#f1f5f9', '-draw', `rectangle 66,${y} 934,${y + 49}`);
  }
  if (i < menRows.length - 1) {
    pinArgs.push('-stroke', '#e2e8f0', '-strokewidth', '1', '-draw', `line 66,${y + 49} 934,${y + 49}`, '-stroke', 'none');
  }
});

// Women's card background + border + header + ALL stripes & lines FIRST
pinArgs.push(
  '-fill', '#ffffff', '-stroke', '#cbd5e1', '-strokewidth', '2',
  '-draw', 'roundrectangle 64,890 936,1338 12,12',
  '-stroke', 'none',
  '-fill', '#0f172a', '-draw', 'rectangle 64,890 936,944'
);

womenRows.forEach((_, i) => {
  const y = 944 + i * 49;
  if (i % 2 === 1) {
    pinArgs.push('-fill', '#f1f5f9', '-draw', `rectangle 66,${y} 934,${y + 49}`);
  }
  if (i < womenRows.length - 1) {
    pinArgs.push('-stroke', '#e2e8f0', '-strokewidth', '1', '-draw', `line 66,${y + 49} 934,${y + 49}`, '-stroke', 'none');
  }
});

// Footer CTA background
pinArgs.push('-fill', '#059669', '-draw', 'roundrectangle 64,1372 936,1458 12,12');

// Now draw ALL text layers cleanly on top with zero overlap
pinArgs.push(
  '-gravity', 'North',
  '-font', FONT_SANS_BOLD, '-pointsize', '46', '-fill', '#ffffff',
  '-annotate', '+0+48', 'International Shoe Size Chart',
  '-font', FONT_SANS, '-pointsize', '25', '-fill', '#cbd5e1',
  '-annotate', '+0+114', 'US · UK / India · EU · Foot Length (CM)',
  '-font', FONT_MONO, '-pointsize', '20', '-fill', '#34d399',
  '-annotate', '+0+164', 'Save & Pin · SizeConverterGlobal.com',
  '-gravity', 'NorthWest',
  // Men's heading & column headers
  '-font', FONT_SANS_BOLD, '-pointsize', '30', '-fill', '#0f172a',
  '-annotate', '+64+262', "Men's Shoe Sizes",
  '-font', FONT_SANS_BOLD, '-pointsize', '21',
  '-fill', '#ffffff', '-annotate', '+140+327', 'US',
  '-fill', '#ffffff', '-annotate', '+335+327', 'UK / IN',
  '-fill', '#34d399', '-annotate', '+565+327', 'EU',
  '-fill', '#a5b4fc', '-annotate', '+755+327', 'CM / JP'
);

menRows.forEach((r, i) => {
  const ty = 366 + i * 49 + 11;
  pinArgs.push(
    '-font', FONT_MONO_BOLD, '-pointsize', '23',
    '-fill', '#0f172a', '-annotate', `+140+${ty}`, r[0],
    '-font', FONT_MONO, '-fill', '#334155', '-annotate', `+350+${ty}`, r[1],
    '-font', FONT_MONO_BOLD, '-fill', '#059669', '-annotate', `+560+${ty}`, r[2],
    '-font', FONT_MONO, '-fill', '#4f46e5', '-annotate', `+750+${ty}`, r[3]
  );
});

pinArgs.push(
  // Women's heading & column headers
  '-font', FONT_SANS_BOLD, '-pointsize', '30', '-fill', '#0f172a',
  '-annotate', '+64+840', "Women's Shoe Sizes",
  '-font', FONT_SANS_BOLD, '-pointsize', '21',
  '-fill', '#ffffff', '-annotate', '+140+905', 'US',
  '-fill', '#ffffff', '-annotate', '+335+905', 'UK / IN',
  '-fill', '#34d399', '-annotate', '+565+905', 'EU',
  '-fill', '#a5b4fc', '-annotate', '+755+905', 'CM / JP'
);

womenRows.forEach((r, i) => {
  const ty = 944 + i * 49 + 11;
  pinArgs.push(
    '-font', FONT_MONO_BOLD, '-pointsize', '23',
    '-fill', '#0f172a', '-annotate', `+140+${ty}`, r[0],
    '-font', FONT_MONO, '-fill', '#334155', '-annotate', `+350+${ty}`, r[1],
    '-font', FONT_MONO_BOLD, '-fill', '#059669', '-annotate', `+560+${ty}`, r[2],
    '-font', FONT_MONO, '-fill', '#4f46e5', '-annotate', `+750+${ty}`, r[3]
  );
});

pinArgs.push(
  '-gravity', 'North',
  '-font', FONT_SANS_BOLD, '-pointsize', '22', '-fill', '#ffffff',
  '-annotate', '+0+1386', 'Compare Nike, Adidas, New Balance, Crocs & 32+ brands',
  '-font', FONT_MONO, '-pointsize', '18', '-fill', '#d1fae5',
  '-annotate', '+0+1421', 'https://www.sizeconverterglobal.com/shoe-size-converter/',
  path.join(PUBLIC_DIR, 'pin-shoe-chart.png')
);

execFileSync('convert', ogArgs);
execFileSync('convert', pinArgs);

// 3. Pinterest Vertical Kids & Baby Shoe Size Chart: 1000 x 1500
const cribRows = [
  ['0C', '0', '15', '0–3M', '7.9 cm'],
  ['2C', '1', '17', '6–9M', '9.8 cm'],
  ['4C', '3', '19', '12–18M', '11.4 cm'],
  ['6C', '5', '22', '2 Yrs', '13.0 cm'],
  ['8C', '7', '24', '3 Yrs', '14.6 cm'],
  ['10C', '9', '27', '4 Yrs', '16.5 cm'],
];

const youthRows = [
  ['11C', '10', '28', '4.5–5Y', '17.3 cm'],
  ['12C', '11', '29.5', '5–6Y', '18.1 cm'],
  ['13C', '12', '31', '6–7Y', '19.0 cm'],
  ['1Y', '13', '32', '7 Yrs', '19.7 cm'],
  ['2Y', '1', '33.5', '7.5–8Y', '20.6 cm'],
  ['3Y', '2', '35', '8–9Y', '21.6 cm'],
  ['5Y', '4.5', '37.5', '10–11Y', '23.7 cm'],
  ['7Y', '6', '40', '12–13Y', '25.4 cm'],
];

const kidsPinArgs = [
  '-size', '1000x1500',
  'xc:#f8fafc',
  '-fill', '#0f172a', '-draw', 'rectangle 0,0 1000,224',
  '-fill', '#059669', '-draw', 'rectangle 0,224 500,234',
  '-fill', '#4f46e5', '-draw', 'rectangle 500,224 1000,234',
  // Crib & Toddler card
  '-fill', '#ffffff', '-stroke', '#cbd5e1', '-strokewidth', '2',
  '-draw', 'roundrectangle 64,312 936,680 12,12',
  '-stroke', 'none',
  '-fill', '#0f172a', '-draw', 'rectangle 64,312 936,366',
];

cribRows.forEach((_, i) => {
  const y = 366 + i * 52;
  if (i % 2 === 1) kidsPinArgs.push('-fill', '#f1f5f9', '-draw', `rectangle 66,${y} 934,${y + 52}`);
  if (i < cribRows.length - 1) kidsPinArgs.push('-stroke', '#e2e8f0', '-strokewidth', '1', '-draw', `line 66,${y + 52} 934,${y + 52}`, '-stroke', 'none');
});

// Little & Big Kid card
kidsPinArgs.push(
  '-fill', '#ffffff', '-stroke', '#cbd5e1', '-strokewidth', '2',
  '-draw', 'roundrectangle 64,768 936,1254 12,12',
  '-stroke', 'none',
  '-fill', '#0f172a', '-draw', 'rectangle 64,768 936,822'
);

youthRows.forEach((_, i) => {
  const y = 822 + i * 54;
  if (i % 2 === 1) kidsPinArgs.push('-fill', '#f1f5f9', '-draw', `rectangle 66,${y} 934,${y + 54}`);
  if (i < youthRows.length - 1) kidsPinArgs.push('-stroke', '#e2e8f0', '-strokewidth', '1', '-draw', `line 66,${y + 54} 934,${y + 54}`, '-stroke', 'none');
});

// Tip Banner & Footer CTA
kidsPinArgs.push(
  '-fill', '#ecfdf5', '-stroke', '#a7f3d0', '-strokewidth', '2',
  '-draw', 'roundrectangle 64,1282 936,1346 10,10',
  '-stroke', 'none',
  '-fill', '#059669', '-draw', 'roundrectangle 64,1372 936,1458 12,12',
  '-gravity', 'North',
  '-font', FONT_SANS_BOLD, '-pointsize', '44', '-fill', '#ffffff',
  '-annotate', '+0+48', 'Kids & Baby Shoe Size Chart',
  '-font', FONT_SANS, '-pointsize', '24', '-fill', '#cbd5e1',
  '-annotate', '+0+114', 'Crib (0C–3C) · Toddler (4C–10C) · Youth (1Y–7Y)',
  '-font', FONT_MONO, '-pointsize', '20', '-fill', '#34d399',
  '-annotate', '+0+164', 'Save & Pin · SizeConverterGlobal.com',
  '-gravity', 'NorthWest',
  '-font', FONT_SANS_BOLD, '-pointsize', '30', '-fill', '#0f172a',
  '-annotate', '+64+262', 'Baby & Toddler Shoes (0–4 Yrs)',
  '-font', FONT_SANS_BOLD, '-pointsize', '20',
  '-fill', '#ffffff', '-annotate', '+108+328', 'US',
  '-fill', '#ffffff', '-annotate', '+262+328', 'UK/IN',
  '-fill', '#34d399', '-annotate', '+430+328', 'EU',
  '-fill', '#e2e8f0', '-annotate', '+582+328', 'Age',
  '-fill', '#a5b4fc', '-annotate', '+764+328', 'Foot CM'
);

cribRows.forEach((r, i) => {
  const ty = 366 + i * 52 + 12;
  kidsPinArgs.push(
    '-font', FONT_MONO_BOLD, '-pointsize', '22',
    '-fill', '#0f172a', '-annotate', `+108+${ty}`, r[0],
    '-font', FONT_MONO, '-fill', '#334155', '-annotate', `+275+${ty}`, r[1],
    '-font', FONT_MONO_BOLD, '-fill', '#059669', '-annotate', `+430+${ty}`, r[2],
    '-font', FONT_SANS, '-fill', '#334155', '-annotate', `+576+${ty}`, r[3],
    '-font', FONT_MONO, '-fill', '#4f46e5', '-annotate', `+762+${ty}`, r[4]
  );
});

kidsPinArgs.push(
  '-font', FONT_SANS_BOLD, '-pointsize', '30', '-fill', '#0f172a',
  '-annotate', '+64+718', 'Little & Big Kid Shoes (4–13 Yrs)',
  '-font', FONT_SANS_BOLD, '-pointsize', '20',
  '-fill', '#ffffff', '-annotate', '+108+784', 'US',
  '-fill', '#ffffff', '-annotate', '+262+784', 'UK/IN',
  '-fill', '#34d399', '-annotate', '+430+784', 'EU',
  '-fill', '#e2e8f0', '-annotate', '+582+784', 'Age',
  '-fill', '#a5b4fc', '-annotate', '+764+784', 'Foot CM'
);

youthRows.forEach((r, i) => {
  const ty = 822 + i * 54 + 13;
  kidsPinArgs.push(
    '-font', FONT_MONO_BOLD, '-pointsize', '22',
    '-fill', '#0f172a', '-annotate', `+108+${ty}`, r[0],
    '-font', FONT_MONO, '-fill', '#334155', '-annotate', `+275+${ty}`, r[1],
    '-font', FONT_MONO_BOLD, '-fill', '#059669', '-annotate', `+430+${ty}`, r[2],
    '-font', FONT_SANS, '-fill', '#334155', '-annotate', `+576+${ty}`, r[3],
    '-font', FONT_MONO, '-fill', '#4f46e5', '-annotate', `+762+${ty}`, r[4]
  );
});

kidsPinArgs.push(
  '-gravity', 'North',
  '-font', FONT_SANS_BOLD, '-pointsize', '20', '-fill', '#065f46',
  '-annotate', '+0+1302', 'Parent Tip: Always leave +0.5 to 1.0 cm toe growth room beyond bare foot length.',
  '-font', FONT_SANS_BOLD, '-pointsize', '22', '-fill', '#ffffff',
  '-annotate', '+0+1386', 'Includes Free Printable A4 Foot Measuring Chart',
  '-font', FONT_MONO, '-pointsize', '18', '-fill', '#d1fae5',
  '-annotate', '+0+1421', 'www.sizeconverterglobal.com/kids-size-converter/',
  path.join(PUBLIC_DIR, 'pin-kids-shoe-chart.png')
);

execFileSync('convert', kidsPinArgs);
console.log('Generated public/og-image.png, public/pin-shoe-chart.png, and public/pin-kids-shoe-chart.png');
