import type { CategoryDataset, SizeRow } from './types';

function makeIn(cm: number): string {
  return (cm / 2.54).toFixed(1);
}

const menTops: SizeRow[] = [
  { id: 'mt-xxs', measureCm: 84, values: { intl: 'XXS', us: '32', uk: '32', eu: '42', it: '42', fr: '42', au: '32', jp: 'XS', cn: '160/80A', india: '34', cm: '84', in_meas: makeIn(84) } },
  { id: 'mt-xs', measureCm: 89, values: { intl: 'XS', us: '34', uk: '34', eu: '44', it: '44', fr: '44', au: '34', jp: 'S', cn: '165/84A', india: '36', cm: '89', in_meas: makeIn(89) } },
  { id: 'mt-s', measureCm: 94, values: { intl: 'S', us: '36', uk: '36', eu: '46', it: '46', fr: '46', au: '36', jp: 'M', cn: '170/88A', india: '38', cm: '94', in_meas: makeIn(94) } },
  { id: 'mt-m', measureCm: 99, values: { intl: 'M', us: '38–40', uk: '38–40', eu: '48–50', it: '48–50', fr: '48–50', au: '38–40', jp: 'L', cn: '175/96A', india: '40', cm: '99', in_meas: makeIn(99) } },
  { id: 'mt-l', measureCm: 107, values: { intl: 'L', us: '42', uk: '42', eu: '52', it: '52', fr: '52', au: '42', jp: 'LL / XL', cn: '180/100A', india: '42', cm: '107', in_meas: makeIn(107) } },
  { id: 'mt-xl', measureCm: 114, values: { intl: 'XL', us: '44–46', uk: '44–46', eu: '54–56', it: '54–56', fr: '54–56', au: '44–46', jp: '3L', cn: '185/108A', india: '44', cm: '114', in_meas: makeIn(114) } },
  { id: 'mt-2xl', measureCm: 122, values: { intl: '2XL', us: '48', uk: '48', eu: '58', it: '58', fr: '58', au: '48', jp: '4L', cn: '190/116A', india: '46', cm: '122', in_meas: makeIn(122) } },
  { id: 'mt-3xl', measureCm: 130, values: { intl: '3XL', us: '50–52', uk: '50–52', eu: '60–62', it: '60–62', fr: '60–62', au: '50–52', jp: '5L', cn: '195/124A', india: '48', cm: '130', in_meas: makeIn(130) } },
  { id: 'mt-4xl', measureCm: 138, values: { intl: '4XL', us: '54', uk: '54', eu: '64', it: '64', fr: '64', au: '54', jp: '6L', cn: '200/132A', india: '50', cm: '138', in_meas: makeIn(138) } },
  { id: 'mt-5xl', measureCm: 146, values: { intl: '5XL', us: '56', uk: '56', eu: '66', it: '66', fr: '66', au: '56', jp: '7L', cn: '205/140A', india: '52', cm: '146', in_meas: makeIn(146) } },
];

const womenDresses: SizeRow[] = [
  { id: 'wd-xxs', measureCm: 78, values: { intl: 'XXS', us: '00–0', uk: '2–4', eu: '30–32', it: '34–36', fr: '32–34', au: '4', jp: '3', cn: '150/76A', india: 'XS / 30', cm: '78', in_meas: makeIn(78) } },
  { id: 'wd-xs', measureCm: 82, values: { intl: 'XS', us: '2', uk: '6', eu: '34', it: '38', fr: '36', au: '6', jp: '5', cn: '155/80A', india: '32', cm: '82', in_meas: makeIn(82) } },
  { id: 'wd-s', measureCm: 86, values: { intl: 'S', us: '4–6', uk: '8–10', eu: '36–38', it: '40–42', fr: '38–40', au: '8–10', jp: '7–9', cn: '160/84A', india: '34–36', cm: '86', in_meas: makeIn(86) } },
  { id: 'wd-m', measureCm: 92, values: { intl: 'M', us: '8–10', uk: '12–14', eu: '40–42', it: '44–46', fr: '42–44', au: '12–14', jp: '11–13', cn: '165/88A', india: '38', cm: '92', in_meas: makeIn(92) } },
  { id: 'wd-l', measureCm: 99, values: { intl: 'L', us: '12–14', uk: '16–18', eu: '44–46', it: '48–50', fr: '46–48', au: '16–18', jp: '15–17', cn: '170/96A', india: '40–42', cm: '99', in_meas: makeIn(99) } },
  { id: 'wd-xl', measureCm: 107, values: { intl: 'XL', us: '16', uk: '20', eu: '48', it: '52', fr: '50', au: '20', jp: '19', cn: '175/104A', india: '44', cm: '107', in_meas: makeIn(107) } },
  { id: 'wd-2xl', measureCm: 115, values: { intl: '2XL', us: '18–20', uk: '22–24', eu: '50–52', it: '54–56', fr: '52–54', au: '22–24', jp: '21', cn: '175/112A', india: '46', cm: '115', in_meas: makeIn(115) } },
  { id: 'wd-3xl', measureCm: 123, values: { intl: '3XL', us: '22', uk: '26', eu: '54', it: '58', fr: '56', au: '26', jp: '23', cn: '180/120A', india: '48', cm: '123', in_meas: makeIn(123) } },
  { id: 'wd-4xl', measureCm: 132, values: { intl: '4XL', us: '24–26', uk: '28–30', eu: '56–58', it: '60–62', fr: '58–60', au: '28', jp: '25', cn: '180/128A', india: '50', cm: '132', in_meas: makeIn(132) } },
  { id: 'wd-5xl', measureCm: 140, values: { intl: '5XL', us: '28', uk: '32', eu: '60', it: '64', fr: '62', au: '30', jp: '27', cn: '180/136A', india: '52', cm: '140', in_meas: makeIn(140) } },
];

const jeansWaist: SizeRow[] = [
  { id: 'jw-28', measureCm: 71, values: { us: 'W28', uk: '28"', eu: '44', it: '44', fr: '38', au: '28', jp: '71', cn: '165/72A', india: '28', intl: 'XS', cm: '71', in_meas: '28.0' } },
  { id: 'jw-29', measureCm: 73.5, values: { us: 'W29', uk: '29"', eu: '45', it: '45', fr: '39', au: '29', jp: '73', cn: '170/74A', india: '29', intl: 'S', cm: '73.5', in_meas: '29.0' } },
  { id: 'jw-30', measureCm: 76, values: { us: 'W30', uk: '30"', eu: '46', it: '46', fr: '40', au: '30', jp: '76', cn: '170/76A', india: '30', intl: 'S', cm: '76', in_meas: '30.0' } },
  { id: 'jw-31', measureCm: 79, values: { us: 'W31', uk: '31"', eu: '47', it: '47', fr: '41', au: '31', jp: '79', cn: '175/78A', india: '31', intl: 'M', cm: '79', in_meas: '31.0' } },
  { id: 'jw-32', measureCm: 81, values: { us: 'W32', uk: '32"', eu: '48', it: '48', fr: '42', au: '32', jp: '81', cn: '175/80A', india: '32', intl: 'M', cm: '81', in_meas: '32.0' } },
  { id: 'jw-33', measureCm: 84, values: { us: 'W33', uk: '33"', eu: '49', it: '49', fr: '43', au: '33', jp: '84', cn: '180/84A', india: '33', intl: 'L', cm: '84', in_meas: '33.0' } },
  { id: 'jw-34', measureCm: 86.5, values: { us: 'W34', uk: '34"', eu: '50', it: '50', fr: '44', au: '34', jp: '86', cn: '180/86A', india: '34', intl: 'L', cm: '86.5', in_meas: '34.0' } },
  { id: 'jw-36', measureCm: 91.5, values: { us: 'W36', uk: '36"', eu: '52', it: '52', fr: '46', au: '36', jp: '91', cn: '185/92A', india: '36', intl: 'XL', cm: '91.5', in_meas: '36.0' } },
  { id: 'jw-38', measureCm: 96.5, values: { us: 'W38', uk: '38"', eu: '54', it: '54', fr: '48', au: '38', jp: '96', cn: '185/96A', india: '38', intl: '2XL', cm: '96.5', in_meas: '38.0' } },
  { id: 'jw-40', measureCm: 101.5, values: { us: 'W40', uk: '40"', eu: '56', it: '56', fr: '50', au: '40', jp: '101', cn: '190/102A', india: '40', intl: '3XL', cm: '101.5', in_meas: '40.0' } },
  { id: 'jw-42', measureCm: 106.5, values: { us: 'W42', uk: '42"', eu: '58', it: '58', fr: '52', au: '42', jp: '106', cn: '190/106A', india: '42', intl: '4XL', cm: '106.5', in_meas: '42.0' } },
];

const suitsJackets: SizeRow[] = [
  { id: 'sj-34', measureCm: 86, values: { us: '34', uk: '34', eu: '44', it: '44', fr: '44', au: '34', jp: 'S (A4)', cn: '165/84Y', india: '34', intl: 'XS', cm: '86', in_meas: '34.0' } },
  { id: 'sj-36', measureCm: 91.5, values: { us: '36', uk: '36', eu: '46', it: '46', fr: '46', au: '36', jp: 'M (A5)', cn: '170/88Y', india: '36', intl: 'S', cm: '91.5', in_meas: '36.0' } },
  { id: 'sj-38', measureCm: 96.5, values: { us: '38', uk: '38', eu: '48', it: '48', fr: '48', au: '38', jp: 'M-L (A6)', cn: '175/92Y', india: '38', intl: 'M', cm: '96.5', in_meas: '38.0' } },
  { id: 'sj-40', measureCm: 101.5, values: { us: '40', uk: '40', eu: '50', it: '50', fr: '50', au: '40', jp: 'L (AB6)', cn: '175/96A', india: '40', intl: 'M-L', cm: '101.5', in_meas: '40.0' } },
  { id: 'sj-42', measureCm: 106.5, values: { us: '42', uk: '42', eu: '52', it: '52', fr: '52', au: '42', jp: 'XL (AB7)', cn: '180/100A', india: '42', intl: 'L', cm: '106.5', in_meas: '42.0' } },
  { id: 'sj-44', measureCm: 112, values: { us: '44', uk: '44', eu: '54', it: '54', fr: '54', au: '44', jp: '2L (BB7)', cn: '185/104A', india: '44', intl: 'XL', cm: '112', in_meas: '44.0' } },
  { id: 'sj-46', measureCm: 117, values: { us: '46', uk: '46', eu: '56', it: '56', fr: '56', au: '46', jp: '3L', cn: '185/108B', india: '46', intl: '2XL', cm: '117', in_meas: '46.0' } },
  { id: 'sj-48', measureCm: 122, values: { us: '48', uk: '48', eu: '58', it: '58', fr: '58', au: '48', jp: '4L', cn: '190/112B', india: '48', intl: '3XL', cm: '122', in_meas: '48.0' } },
];

export const clothingDataset: CategoryDataset = {
  category: 'clothing',
  label: 'Clothing',
  shortLabel: 'Clothing',
  subCategories: [
    {
      id: 'tops',
      label: 'Tops / Shirts (Men)',
      measureLabel: 'Chest Circumference',
      measureUnit: 'cm',
      rulerMinCm: 84,
      rulerMaxCm: 146,
      rulerStepCm: 1,
      regions: ['intl', 'us', 'uk', 'eu', 'it', 'fr', 'au', 'jp', 'cn', 'india', 'cm', 'in_meas'],
      defaultFrom: 'intl',
      defaultTo: 'eu',
      rows: menTops,
    },
    {
      id: 'dresses',
      label: 'Dresses (Women)',
      measureLabel: 'Bust Circumference',
      measureUnit: 'cm',
      rulerMinCm: 78,
      rulerMaxCm: 140,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'it', 'fr', 'au', 'jp', 'cn', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'uk',
      rows: womenDresses,
    },
    {
      id: 'jeans',
      label: 'Jeans / Waist',
      measureLabel: 'Waist Circumference',
      measureUnit: 'cm',
      rulerMinCm: 71,
      rulerMaxCm: 106.5,
      rulerStepCm: 0.5,
      regions: ['us', 'uk', 'eu', 'it', 'fr', 'au', 'jp', 'cn', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: jeansWaist,
    },
    {
      id: 'suits',
      label: 'Suits / Jackets',
      measureLabel: 'Chest Circumference',
      measureUnit: 'cm',
      rulerMinCm: 86,
      rulerMaxCm: 122,
      rulerStepCm: 0.5,
      regions: ['us', 'uk', 'eu', 'it', 'fr', 'au', 'jp', 'cn', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: suitsJackets,
    },
  ],
};
