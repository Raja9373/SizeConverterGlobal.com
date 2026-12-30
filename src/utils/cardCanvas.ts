import type { FamilyMemberSize } from '../data/types';
import { REGIONS } from '../data/types';

/**
 * Generates a crisp, high-resolution downloadable PNG Family Size Card using Canvas 2D.
 * Zero external dependencies and zero uploads.
 */
export function downloadFamilyCardPng(entries: FamilyMemberSize[]) {
  const width = 1080;
  const rowHeight = 68;
  const headerHeight = 160;
  const footerHeight = 90;
  const contentRows = Math.max(entries.length, 1);
  const height = headerHeight + contentRows * rowHeight + footerHeight + 60;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);

  // Subtle top bar accent
  const grad = ctx.createLinearGradient(0, 0, width, 0);
  grad.addColorStop(0, '#059669');
  grad.addColorStop(1, '#4f46e5');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, 12);

  // Title block
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 42px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Family Size Card', 56, 86);

  ctx.fillStyle = '#64748b';
  ctx.font = '500 22px "DM Sans", system-ui, sans-serif';
  ctx.fillText(
    `SizeConverterGlobal.com  ·  Saved ${new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })}`,
    56,
    124
  );

  // Column header divider
  const tableTop = headerHeight + 10;
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(56, tableTop, width - 112, 46);

  ctx.fillStyle = '#334155';
  ctx.font = '600 18px "DM Sans", system-ui, sans-serif';
  ctx.fillText('Person', 76, tableTop + 30);
  ctx.fillText('Category', 310, tableTop + 30);
  ctx.fillText('Size', 580, tableTop + 30);
  ctx.fillText('Length / CM', 740, tableTop + 30);
  ctx.fillText('Brand Note', 880, tableTop + 30);

  let y = tableTop + 46;
  if (entries.length === 0) {
    ctx.fillStyle = '#64748b';
    ctx.font = '400 22px "DM Sans", system-ui, sans-serif';
    ctx.fillText('No saved sizes yet. Add entries on SizeConverterGlobal.com.', 76, y + 44);
  } else {
    entries.forEach((item, idx) => {
      if (idx % 2 === 1) {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(56, y, width - 112, rowHeight);
      }

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(56, y + rowHeight);
      ctx.lineTo(width - 56, y + rowHeight);
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = '600 21px "DM Sans", system-ui, sans-serif';
      ctx.fillText(item.memberName.slice(0, 18), 76, y + 32);

      ctx.fillStyle = '#64748b';
      ctx.font = '400 16px "DM Sans", system-ui, sans-serif';
      ctx.fillText(item.relation, 76, y + 54);

      ctx.fillStyle = '#334155';
      ctx.font = '500 20px "DM Sans", system-ui, sans-serif';
      const catText = `${item.category.charAt(0).toUpperCase()}${item.category.slice(1)} (${item.subCategory})`;
      ctx.fillText(catText.slice(0, 22), 310, y + 42);

      ctx.fillStyle = '#059669';
      ctx.font = '700 22px "JetBrains Mono", monospace';
      const regionShort = REGIONS[item.region]?.shortLabel ?? item.region.toUpperCase();
      ctx.fillText(`${regionShort} ${item.sizeValue}`, 580, y + 42);

      ctx.fillStyle = '#0f172a';
      ctx.font = '500 20px "JetBrains Mono", monospace';
      ctx.fillText(item.cmValue ? `${item.cmValue} cm` : '—', 740, y + 42);

      ctx.fillStyle = '#475569';
      ctx.font = '400 18px "DM Sans", system-ui, sans-serif';
      ctx.fillText((item.brandNote || '—').slice(0, 16), 880, y + 42);

      y += rowHeight;
    });
  }

  // Footer
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 18px "DM Sans", system-ui, sans-serif';
  ctx.fillText(
    'Generated locally in your browser at https://www.sizeconverterglobal.com · Zero account required',
    56,
    height - 36
  );

  const link = document.createElement('a');
  link.download = 'family-size-card.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}
