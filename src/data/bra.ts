import type { CategoryDataset, SizeRow } from './types';

const BANDS = [
  { bandIn: 30, cm: 65, frOffset: 15, itCode: '1', auCode: '8', usBand: '30', ukBand: '30', euBand: '65', jpBand: '65', cnBand: '65', indiaBand: '30' },
  { bandIn: 32, cm: 70, frOffset: 15, itCode: '2', auCode: '10', usBand: '32', ukBand: '32', euBand: '70', jpBand: '70', cnBand: '70', indiaBand: '32' },
  { bandIn: 34, cm: 75, frOffset: 15, itCode: '3', auCode: '12', usBand: '34', ukBand: '34', euBand: '75', jpBand: '75', cnBand: '75', indiaBand: '34' },
  { bandIn: 36, cm: 80, frOffset: 15, itCode: '4', auCode: '14', usBand: '36', ukBand: '36', euBand: '80', jpBand: '80', cnBand: '80', indiaBand: '36' },
  { bandIn: 38, cm: 85, frOffset: 15, itCode: '5', auCode: '16', usBand: '38', ukBand: '38', euBand: '85', jpBand: '85', cnBand: '85', indiaBand: '38' },
  { bandIn: 40, cm: 90, frOffset: 15, itCode: '6', auCode: '18', usBand: '40', ukBand: '40', euBand: '90', jpBand: '90', cnBand: '90', indiaBand: '40' },
  { bandIn: 42, cm: 95, frOffset: 15, itCode: '7', auCode: '20', usBand: '42', ukBand: '42', euBand: '95', jpBand: '95', cnBand: '95', indiaBand: '42' },
];

const CUPS = [
  { id: 'A', us: 'A', uk: 'A', eu: 'A', fr: 'A', au: 'A', jp: 'B', cn: 'A', it: 'A', india: 'A', diffCm: 12 },
  { id: 'B', us: 'B', uk: 'B', eu: 'B', fr: 'B', au: 'B', jp: 'C', cn: 'B', it: 'B', india: 'B', diffCm: 14 },
  { id: 'C', us: 'C', uk: 'C', eu: 'C', fr: 'C', au: 'C', jp: 'D', cn: 'C', it: 'C', india: 'C', diffCm: 16 },
  { id: 'D', us: 'D', uk: 'D', eu: 'D', fr: 'D', au: 'D', jp: 'E', cn: 'D', it: 'D', india: 'D', diffCm: 18 },
  { id: 'DD', us: 'DD (E)', uk: 'DD', eu: 'E', fr: 'E', au: 'DD', jp: 'F', cn: 'E', it: 'E', india: 'DD', diffCm: 20 },
  { id: 'DDD', us: 'DDD (F)', uk: 'E', eu: 'F', fr: 'F', au: 'E', jp: 'G', cn: 'F', it: 'F', india: 'E', diffCm: 22 },
  { id: 'G', us: 'G', uk: 'F', eu: 'G', fr: 'G', au: 'F', jp: 'H', cn: 'G', it: 'G', india: 'F', diffCm: 24 },
];

const braRows: SizeRow[] = [];
for (const b of BANDS) {
  for (const c of CUPS) {
    const bustCm = b.cm + c.diffCm;
    braRows.push({
      id: `bra-${b.bandIn}-${c.id}`,
      measureCm: b.cm,
      measureNote: `Bust ~${bustCm} cm`,
      values: {
        us: `${b.usBand}${c.us}`,
        uk: `${b.ukBand}${c.uk}`,
        eu: `${b.euBand}${c.eu}`,
        fr: `${b.cm + b.frOffset}${c.fr}`,
        au: `${b.auCode}${c.au}`,
        it: `${b.itCode}${c.it}`,
        jp: `${c.jp}${b.jpBand}`,
        cn: `${b.cnBand}${c.cn}`,
        india: `${b.indiaBand}${c.india}`,
        cm: `${b.cm} / ${bustCm}`,
        in_meas: `${b.bandIn}" / ${(bustCm / 2.54).toFixed(0)}"`,
      },
    });
  }
}

const bandOnlyRows: SizeRow[] = BANDS.map((b) => ({
  id: `band-${b.bandIn}`,
  measureCm: b.cm,
  values: {
    us: `${b.usBand}`,
    uk: `${b.ukBand}`,
    eu: `${b.euBand}`,
    fr: `${b.cm + b.frOffset}`,
    au: `${b.auCode}`,
    it: `${b.itCode}`,
    jp: `${b.jpBand}`,
    cn: `${b.cnBand}`,
    india: `${b.indiaBand}`,
    cm: `${b.cm} cm`,
    in_meas: `${b.bandIn}"`,
  },
}));

export const braDataset: CategoryDataset = {
  category: 'bra',
  label: 'Bra Sizes',
  shortLabel: 'Bra',
  subCategories: [
    {
      id: 'band-cup',
      label: 'Band + Cup',
      measureLabel: 'Underbust Band',
      measureUnit: 'cm',
      rulerMinCm: 65,
      rulerMaxCm: 95,
      rulerStepCm: 5,
      regions: ['us', 'uk', 'eu', 'fr', 'au', 'it', 'jp', 'cn', 'india', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'uk',
      rows: braRows,
    },
    {
      id: 'band-only',
      label: 'Band Only',
      measureLabel: 'Underbust Band',
      measureUnit: 'cm',
      rulerMinCm: 65,
      rulerMaxCm: 95,
      rulerStepCm: 5,
      regions: ['us', 'uk', 'eu', 'fr', 'au', 'it', 'jp', 'cn', 'india', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: bandOnlyRows,
    },
  ],
};

/** Computes the closest sister sizes (down a band + up a cup, up a band + down a cup) */
export function getSisterSizes(rowId: string): { smallerBand?: string; largerBand?: string } {
  const parts = rowId.split('-');
  if (parts.length !== 3 || parts[0] !== 'bra') return {};
  const bandIdx = BANDS.findIndex((b) => String(b.bandIn) === parts[1]);
  const cupIdx = CUPS.findIndex((c) => c.id === parts[2]);
  if (bandIdx === -1 || cupIdx === -1) return {};
  const smallerBand =
    bandIdx > 0 && cupIdx < CUPS.length - 1
      ? `${BANDS[bandIdx - 1].usBand}${CUPS[cupIdx + 1].id}`
      : undefined;
  const largerBand =
    bandIdx < BANDS.length - 1 && cupIdx > 0
      ? `${BANDS[bandIdx + 1].usBand}${CUPS[cupIdx - 1].id}`
      : undefined;
  return { smallerBand, largerBand };
}
