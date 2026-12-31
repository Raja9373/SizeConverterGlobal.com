import type { FamilyMemberSize } from '../data/types';
import { REGIONS } from '../data/types';

/**
 * Generates a crisp, high-resolution downloadable PNG Family Size Card using Canvas 2D.
 * Zero external dependencies and zero uploads.
 */
export function downloadFamilyCardPng(entries: FamilyMemberSize[]) {
  const width = 1080;
  const rowHeight = 82;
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
  ctx.fillText('Family & Plus-Size Card', 56, 86);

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
  ctx.fillText('Category', 290, tableTop + 30);
  ctx.fillText('Size', 530, tableTop + 30);
  ctx.fillText('Metrics / Fit Profile', 690, tableTop + 30);
  ctx.fillText('Brand Note', 900, tableTop + 30);

  let y = tableTop + 46;
  if (entries.length === 0) {
    ctx.fillStyle = '#64748b';
    ctx.font = '400 22px "DM Sans", system-ui, sans-serif';
    ctx.fillText('No saved sizes yet. Add entries on SizeConverterGlobal.com.', 76, y + 48);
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
      ctx.fillText(item.memberName.slice(0, 17), 76, y + 36);

      ctx.fillStyle = '#64748b';
      ctx.font = '400 15px "DM Sans", system-ui, sans-serif';
      ctx.fillText(
        `${item.relation}${item.isPlusProfile ? ' · Plus' : ''}`,
        76,
        y + 58
      );

      ctx.fillStyle = '#334155';
      ctx.font = '500 18px "DM Sans", system-ui, sans-serif';
      const catText = `${item.category.charAt(0).toUpperCase()}${item.category.slice(1)} (${item.subCategory})`;
      ctx.fillText(catText.slice(0, 22), 290, y + 46);

      ctx.fillStyle = '#059669';
      ctx.font = '700 21px "JetBrains Mono", monospace';
      const regionShort = REGIONS[item.region]?.shortLabel ?? item.region.toUpperCase();
      ctx.fillText(`${regionShort} ${item.sizeValue}`.slice(0, 14), 530, y + 46);

      ctx.fillStyle = '#0f172a';
      ctx.font = '500 17px "JetBrains Mono", monospace';
      ctx.fillText(item.cmValue ? `${item.cmValue} cm` : '—', 690, y + 34);

      const extras = [
        item.bustCm ? `B${item.bustCm}` : '',
        item.waistCm ? `W${item.waistCm}` : '',
        item.hipCm ? `H${item.hipCm}` : '',
        item.shoeWidth ? item.shoeWidth.split(' ')[0] : '',
        item.calfCm ? `C${item.calfCm}` : '',
      ].filter(Boolean);
      if (extras.length > 0) {
        ctx.fillStyle = '#4f46e5';
        ctx.font = '500 13px "JetBrains Mono", monospace';
        ctx.fillText(extras.join(' · ').slice(0, 26), 690, y + 58);
      }

      ctx.fillStyle = '#475569';
      ctx.font = '400 16px "DM Sans", system-ui, sans-serif';
      ctx.fillText((item.brandNote || '—').slice(0, 14), 900, y + 34);
      const growthText = [
        item.ageNote ? item.ageNote.slice(0, 14) : '',
        item.lastMeasured ? item.lastMeasured : '',
      ].filter(Boolean);
      if (growthText.length > 0) {
        ctx.fillStyle = '#059669';
        ctx.font = '500 12px "JetBrains Mono", monospace';
        ctx.fillText(growthText.join(' · ').slice(0, 18), 900, y + 58);
      }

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
