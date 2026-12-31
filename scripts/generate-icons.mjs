import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
fs.mkdirSync(PUBLIC_DIR, { recursive: true });

// Render the geometric ruler mark cleanly at 512x512 via ImageMagick primitives (crisp pixel edges at every size)
function renderIconPng(size, outPath, paddingRatio = 0, opaqueBg = false) {
  const s = (n) => Number(((n / 64) * size).toFixed(2));
  const pad = paddingRatio * size;
  const drawSize = size - pad * 2;
  const k = (n) => Number((pad + (n / 64) * drawSize).toFixed(2));

  const args = [
    '-size', `${size}x${size}`,
    opaqueBg ? 'xc:#0f172a' : 'xc:none',
    // Rounded dark slate background tile (skip corner cutout when opaque for iOS)
    ...(opaqueBg
      ? []
      : ['-fill', '#0f172a', '-draw', `roundrectangle ${k(2)},${k(2)} ${k(62)},${k(62)} ${s(14)},${s(14)}`]),
    // Dual-scale emerald + indigo top bar
    '-fill', '#10b981',
    '-draw', `rectangle ${k(16)},${k(14)} ${k(32)},${k(20)}`,
    '-fill', '#6366f1',
    '-draw', `rectangle ${k(32)},${k(14)} ${k(48)},${k(20)}`,
    // Crisp white ruler body
    '-fill', '#ffffff',
    '-draw', `roundrectangle ${k(10)},${k(24)} ${k(54)},${k(46)} ${s(4)},${s(4)}`,
    // Precision alternating tick marks
    '-fill', '#0f172a',
    '-draw', `rectangle ${k(18)},${k(24)} ${k(22)},${k(34)}`,
    '-fill', '#059669',
    '-draw', `rectangle ${k(26)},${k(24)} ${k(30)},${k(39)}`,
    '-fill', '#0f172a',
    '-draw', `rectangle ${k(34)},${k(24)} ${k(38)},${k(34)}`,
    '-fill', '#4f46e5',
    '-draw', `rectangle ${k(42)},${k(24)} ${k(46)},${k(39)}`,
    // Subtle emerald bottom scale bar
    '-fill', '#34d399',
    '-draw', `roundrectangle ${k(16)},${k(50)} ${k(48)},${k(53)} ${s(1.5)},${s(1.5)}`,
    outPath,
  ];
  execFileSync('convert', args);
}

const tmp48 = path.join(PUBLIC_DIR, '.tmp-favicon-48.png');
renderIconPng(16, path.join(PUBLIC_DIR, 'favicon-16x16.png'));
renderIconPng(32, path.join(PUBLIC_DIR, 'favicon-32x32.png'));
renderIconPng(48, tmp48);
renderIconPng(180, path.join(PUBLIC_DIR, 'apple-touch-icon.png'), 0.06, true);
renderIconPng(192, path.join(PUBLIC_DIR, 'icon-192.png'));
renderIconPng(512, path.join(PUBLIC_DIR, 'icon-512.png'));

// Multi-size ICO (16x16, 32x32, 48x48)
execFileSync('convert', [
  path.join(PUBLIC_DIR, 'favicon-16x16.png'),
  path.join(PUBLIC_DIR, 'favicon-32x32.png'),
  tmp48,
  path.join(PUBLIC_DIR, 'favicon.ico'),
]);

if (fs.existsSync(tmp48)) fs.unlinkSync(tmp48);
console.log('Generated favicon-16x16.png, favicon-32x32.png, favicon.ico (16/32/48), apple-touch-icon.png, icon-192.png, and icon-512.png');
