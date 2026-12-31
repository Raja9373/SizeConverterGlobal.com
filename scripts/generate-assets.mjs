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
execFileSync('convert', [
  path.join(PUBLIC_DIR, 'og-image.png'),
  '-background', '#0f172a',
  '-flatten',
  '-alpha', 'off',
  '-colorspace', 'sRGB',
  '-depth', '8',
  '-strip',
  '-interlace', 'none',
  '-sampling-factor', '4:2:0',
  '-quality', '86',
  path.join(PUBLIC_DIR, 'og-image.jpg'),
]);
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

// 4. Pinterest Vertical Plus Size Quick Reference Chart: 1000 x 1500
const plusRows = [
  ['12W / 0X', '14–16', '42–44', 'XL / 40"', '00 (M/L)'],
  ['14W / 0X', '16–18', '44–46', 'XXL / 42"', '0 (L)'],
  ['16W / 1X', '18–20', '46–48', 'XXL / 44"', '1 (XL)'],
  ['18W / 1X', '20–22', '48–50', '3XL / 46"', '2 (2X)'],
  ['20W / 2X', '22–24', '50–52', '3XL / 48"', '2 (2X)'],
  ['22W / 2X', '24–26', '52–54', '4XL / 50"', '3 (3X)'],
  ['24W / 3X', '26–28', '54–56', '4XL / 52"', '3 (3X)'],
  ['26W / 3X', '28–30', '56–58', '5XL / 54"', '4 (4X)'],
  ['28W / 4X', '30–32', '58–60', '5XL / 56"', '4 (4X)'],
  ['30W / 4X', '32–34', '60–62', '6XL / 58"', '5 (5X)'],
  ['32W / 5X', '34–36', '62–64', '7XL / 60"', '6 (6X)'],
];

const bigTallRows = [
  ['1XL / LT', '46–48', '56–58', '38–40"', '117–122 cm'],
  ['2XL / XLT', '50–52', '60–62', '42–44"', '127–132 cm'],
  ['3XL / 2XLT', '54–56', '64–66', '46–48"', '137–142 cm'],
  ['4XL / 3XLT', '58–60', '68–70', '50–52"', '147–152 cm'],
  ['5XL / 4XLT', '62–64', '72–74', '54–56"', '157–162 cm'],
];

const plusPinArgs = [
  '-size', '1000x1500',
  'xc:#f8fafc',
  '-fill', '#0f172a', '-draw', 'rectangle 0,0 1000,224',
  '-fill', '#059669', '-draw', 'rectangle 0,224 500,234',
  '-fill', '#4f46e5', '-draw', 'rectangle 500,224 1000,234',
  // Women's Plus card
  '-fill', '#ffffff', '-stroke', '#cbd5e1', '-strokewidth', '2',
  '-draw', 'roundrectangle 56,306 944,918 12,12',
  '-stroke', 'none',
  '-fill', '#0f172a', '-draw', 'rectangle 56,306 944,362',
];

plusRows.forEach((_, i) => {
  const y = 362 + i * 50;
  if (i % 2 === 1) plusPinArgs.push('-fill', '#f1f5f9', '-draw', `rectangle 58,${y} 942,${y + 50}`);
  if (i < plusRows.length - 1) plusPinArgs.push('-stroke', '#e2e8f0', '-strokewidth', '1', '-draw', `line 58,${y + 50} 942,${y + 50}`, '-stroke', 'none');
});

// Men's Big & Tall card
plusPinArgs.push(
  '-fill', '#ffffff', '-stroke', '#cbd5e1', '-strokewidth', '2',
  '-draw', 'roundrectangle 56,994 944,1300 12,12',
  '-stroke', 'none',
  '-fill', '#0f172a', '-draw', 'rectangle 56,994 944,1048'
);

bigTallRows.forEach((_, i) => {
  const y = 1048 + i * 50;
  if (i % 2 === 1) plusPinArgs.push('-fill', '#f1f5f9', '-draw', `rectangle 58,${y} 942,${y + 50}`);
  if (i < bigTallRows.length - 1) plusPinArgs.push('-stroke', '#e2e8f0', '-strokewidth', '1', '-draw', `line 58,${y + 50} 942,${y + 50}`, '-stroke', 'none');
});

plusPinArgs.push(
  '-fill', '#059669', '-draw', 'roundrectangle 56,1338 944,1450 12,12',
  '-gravity', 'North',
  '-font', FONT_SANS_BOLD, '-pointsize', '44', '-fill', '#ffffff',
  '-annotate', '+0+46', 'Plus Size & Big & Tall Chart',
  '-font', FONT_SANS, '-pointsize', '23', '-fill', '#cbd5e1',
  '-annotate', '+0+112', 'US · UK / AU · EU · India · Torrid (00–6)',
  '-font', FONT_MONO, '-pointsize', '20', '-fill', '#34d399',
  '-annotate', '+0+162', 'Save & Pin · SizeConverterGlobal.com',
  '-gravity', 'NorthWest',
  '-font', FONT_SANS_BOLD, '-pointsize', '28', '-fill', '#0f172a',
  '-annotate', '+56+258', "Women's Plus Size (12W–32W / 0X–5X)",
  '-font', FONT_SANS_BOLD, '-pointsize', '19',
  '-fill', '#ffffff', '-annotate', '+82+324', 'US PLUS',
  '-fill', '#ffffff', '-annotate', '+268+324', 'UK / AU',
  '-fill', '#34d399', '-annotate', '+448+324', 'EU',
  '-fill', '#fbbf24', '-annotate', '+600+324', 'INDIA',
  '-fill', '#a5b4fc', '-annotate', '+788+324', 'TORRID'
);

plusRows.forEach((r, i) => {
  const ty = 362 + i * 50 + 13;
  plusPinArgs.push(
    '-font', FONT_MONO_BOLD, '-pointsize', '20',
    '-fill', '#0f172a', '-annotate', `+82+${ty}`, r[0],
    '-font', FONT_MONO, '-fill', '#334155', '-annotate', `+274+${ty}`, r[1],
    '-font', FONT_MONO_BOLD, '-fill', '#059669', '-annotate', `+436+${ty}`, r[2],
    '-font', FONT_MONO, '-fill', '#b45309', '-annotate', `+590+${ty}`, r[3],
    '-font', FONT_MONO_BOLD, '-fill', '#4f46e5', '-annotate', `+784+${ty}`, r[4]
  );
});

plusPinArgs.push(
  '-font', FONT_SANS_BOLD, '-pointsize', '28', '-fill', '#0f172a',
  '-annotate', '+56+946', "Men's Big & Tall (Suits & Waist)",
  '-font', FONT_SANS_BOLD, '-pointsize', '19',
  '-fill', '#ffffff', '-annotate', '+82+1010', 'SIZE',
  '-fill', '#ffffff', '-annotate', '+272+1010', 'US SUIT',
  '-fill', '#34d399', '-annotate', '+452+1010', 'EU SUIT',
  '-fill', '#e2e8f0', '-annotate', '+614+1010', 'WAIST',
  '-fill', '#a5b4fc', '-annotate', '+774+1010', 'CHEST'
);

bigTallRows.forEach((r, i) => {
  const ty = 1048 + i * 50 + 13;
  plusPinArgs.push(
    '-font', FONT_MONO_BOLD, '-pointsize', '20',
    '-fill', '#0f172a', '-annotate', `+82+${ty}`, r[0],
    '-font', FONT_MONO, '-fill', '#334155', '-annotate', `+276+${ty}`, r[1],
    '-font', FONT_MONO_BOLD, '-fill', '#059669', '-annotate', `+454+${ty}`, r[2],
    '-font', FONT_MONO, '-fill', '#334155', '-annotate', `+606+${ty}`, r[3],
    '-font', FONT_MONO, '-fill', '#4f46e5', '-annotate', `+768+${ty}`, r[4]
  );
});

plusPinArgs.push(
  '-gravity', 'North',
  '-font', FONT_SANS_BOLD, '-pointsize', '22', '-fill', '#ffffff',
  '-annotate', '+0+1360', 'Includes 38–54 Bra Sister Sizes, 2E–6E Shoes & Wide-Calf Boots',
  '-font', FONT_MONO, '-pointsize', '18', '-fill', '#d1fae5',
  '-annotate', '+0+1402', 'www.sizeconverterglobal.com/plus-size-converter/',
  path.join(PUBLIC_DIR, 'pin-plus-size-chart.png')
);

execFileSync('convert', plusPinArgs);

// 5. Pinterest Vertical Ring Sizer Chart: 1000 x 1500
const ringChartRows = [
  ['4', 'H', '47', '7', '14.9 mm', '46.8 mm'],
  ['5', 'J 1/2', '49', '9', '15.7 mm', '49.3 mm'],
  ['6', 'L 1/2', '52', '12', '16.5 mm', '51.9 mm'],
  ['6.5', 'M 1/2', '53', '13', '16.9 mm', '53.1 mm'],
  ['7', 'N 1/2', '54.5', '14', '17.3 mm', '54.4 mm'],
  ['7.5', 'O 1/2', '55.5', '15.5', '17.7 mm', '55.7 mm'],
  ['8', 'P 1/2', '57', '17', '18.1 mm', '57.0 mm'],
  ['8.5', 'Q 1/2', '58.5', '18', '18.5 mm', '58.3 mm'],
  ['9', 'R 1/2', '59.5', '19', '18.9 mm', '59.5 mm'],
  ['10', 'T 1/2', '62', '22', '19.8 mm', '62.1 mm'],
  ['11', 'V 1/2', '64.5', '24', '20.6 mm', '64.6 mm'],
  ['12', 'X 1/2', '67', '27', '21.4 mm', '67.2 mm'],
  ['13', 'Z', '70', '29', '22.2 mm', '69.7 mm'],
];

const ringPinArgs = [
  '-size', '1000x1500',
  'xc:#f8fafc',
  '-fill', '#0f172a', '-draw', 'rectangle 0,0 1000,224',
  '-fill', '#059669', '-draw', 'rectangle 0,224 500,234',
  '-fill', '#4f46e5', '-draw', 'rectangle 500,224 1000,234',
  // Main Ring table card
  '-fill', '#ffffff', '-stroke', '#cbd5e1', '-strokewidth', '2',
  '-draw', 'roundrectangle 56,306 944,1040 12,12',
  '-stroke', 'none',
  '-fill', '#0f172a', '-draw', 'rectangle 56,306 944,364',
];

ringChartRows.forEach((_, i) => {
  const y = 364 + i * 52;
  if (i % 2 === 1) ringPinArgs.push('-fill', '#f1f5f9', '-draw', `rectangle 58,${y} 942,${y + 52}`);
  if (i < ringChartRows.length - 1) ringPinArgs.push('-stroke', '#e2e8f0', '-strokewidth', '1', '-draw', `line 58,${y + 52} 942,${y + 52}`, '-stroke', 'none');
});

// Quick How-to-Measure panel
ringPinArgs.push(
  '-fill', '#eef2ff', '-stroke', '#c7d2fe', '-strokewidth', '2',
  '-draw', 'roundrectangle 56,1076 944,1300 12,12',
  '-stroke', 'none',
  '-fill', '#059669', '-draw', 'roundrectangle 56,1338 944,1450 12,12',
  '-gravity', 'North',
  '-font', FONT_SANS_BOLD, '-pointsize', '44', '-fill', '#ffffff',
  '-annotate', '+0+46', 'International Ring Size Chart',
  '-font', FONT_SANS, '-pointsize', '23', '-fill', '#cbd5e1',
  '-annotate', '+0+112', 'US · UK / AU · EU · India · MM Diameter & Circumference',
  '-font', FONT_MONO, '-pointsize', '20', '-fill', '#34d399',
  '-annotate', '+0+162', 'Save & Pin · SizeConverterGlobal.com',
  '-gravity', 'NorthWest',
  '-font', FONT_SANS_BOLD, '-pointsize', '28', '-fill', '#0f172a',
  '-annotate', '+56+258', 'Standard Ring Equivalents (US 4–13)',
  '-font', FONT_SANS_BOLD, '-pointsize', '18',
  '-fill', '#ffffff', '-annotate', '+84+326', 'US',
  '-fill', '#ffffff', '-annotate', '+204+326', 'UK / AU',
  '-fill', '#34d399', '-annotate', '+366+326', 'EU / ISO',
  '-fill', '#fbbf24', '-annotate', '+516+326', 'INDIA',
  '-fill', '#a5b4fc', '-annotate', '+644+326', 'DIAMETER',
  '-fill', '#e2e8f0', '-annotate', '+808+326', 'CIRC.'
);

ringChartRows.forEach((r, i) => {
  const ty = 364 + i * 52 + 14;
  ringPinArgs.push(
    '-font', FONT_MONO_BOLD, '-pointsize', '20',
    '-fill', '#0f172a', '-annotate', `+84+${ty}`, r[0],
    '-font', FONT_MONO, '-fill', '#334155', '-annotate', `+204+${ty}`, r[1],
    '-font', FONT_MONO_BOLD, '-fill', '#059669', '-annotate', `+378+${ty}`, r[2],
    '-font', FONT_MONO, '-fill', '#b45309', '-annotate', `+526+${ty}`, r[3],
    '-font', FONT_MONO_BOLD, '-fill', '#4f46e5', '-annotate', `+648+${ty}`, r[4],
    '-font', FONT_MONO, '-fill', '#334155', '-annotate', `+804+${ty}`, r[5]
  );
});

ringPinArgs.push(
  '-font', FONT_SANS_BOLD, '-pointsize', '24', '-fill', '#312e81',
  '-annotate', '+92+1108', 'How to Measure Ring Size Accurately at Home',
  '-font', FONT_SANS, '-pointsize', '20', '-fill', '#1e293b',
  '-annotate', '+92+1156', '1. Wrap a 5 mm paper strip snugly around the base of your finger.',
  '-annotate', '+92+1198', '2. Mark the overlap, lay flat against a ruler, and match Circumference (mm).',
  '-annotate', '+92+1240', '3. Measure at room temperature—wide bands (>6 mm) need +0.5 US size up.',
  '-gravity', 'North',
  '-font', FONT_SANS_BOLD, '-pointsize', '22', '-fill', '#ffffff',
  '-annotate', '+0+1360', 'Calibrated 85.6 mm Credit-Card Screen Ring Sizer Available Online',
  '-font', FONT_MONO, '-pointsize', '18', '-fill', '#d1fae5',
  '-annotate', '+0+1402', 'www.sizeconverterglobal.com/printable-sizers/ring-sizer/',
  path.join(PUBLIC_DIR, 'pin-ring-sizer.png')
);

execFileSync('convert', ringPinArgs);
console.log('Generated og-image.png, pin-shoe-chart.png, pin-kids-shoe-chart.png, pin-plus-size-chart.png, and pin-ring-sizer.png');
