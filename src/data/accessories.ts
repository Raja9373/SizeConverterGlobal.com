import type { CategoryDataset, SizeRow } from './types';

const hatRows: SizeRow[] = [
  { id: 'h-xxs', measureCm: 53, values: { intl: 'XXS', cm: '53', in_meas: '20.9', us: '6⅝', uk: '6½', eu: '53', fr: '53', it: '53', au: '6½', jp: '53', cn: '53', india: '53' } },
  { id: 'h-xs', measureCm: 54, values: { intl: 'XS', cm: '54', in_meas: '21.3', us: '6¾', uk: '6⅝', eu: '54', fr: '54', it: '54', au: '6⅝', jp: '54', cn: '54', india: '54' } },
  { id: 'h-s', measureCm: 55, values: { intl: 'S', cm: '55', in_meas: '21.7', us: '6⅞', uk: '6¾', eu: '55', fr: '55', it: '55', au: '6¾', jp: '55', cn: '55', india: '55' } },
  { id: 'h-s2', measureCm: 56, values: { intl: 'S/M', cm: '56', in_meas: '22.0', us: '7', uk: '6⅞', eu: '56', fr: '56', it: '56', au: '6⅞', jp: '56', cn: '56', india: '56' } },
  { id: 'h-m', measureCm: 57, values: { intl: 'M', cm: '57', in_meas: '22.4', us: '7⅛', uk: '7', eu: '57', fr: '57', it: '57', au: '7', jp: '57', cn: '57', india: '57' } },
  { id: 'h-m2', measureCm: 58, values: { intl: 'M/L', cm: '58', in_meas: '22.8', us: '7¼', uk: '7⅛', eu: '58', fr: '58', it: '58', au: '7⅛', jp: '58', cn: '58', india: '58' } },
  { id: 'h-l', measureCm: 59, values: { intl: 'L', cm: '59', in_meas: '23.2', us: '7⅜', uk: '7¼', eu: '59', fr: '59', it: '59', au: '7¼', jp: '59', cn: '59', india: '59' } },
  { id: 'h-xl', measureCm: 60, values: { intl: 'XL', cm: '60', in_meas: '23.6', us: '7½', uk: '7⅜', eu: '60', fr: '60', it: '60', au: '7⅜', jp: '60', cn: '60', india: '60' } },
  { id: 'h-xxl', measureCm: 61, values: { intl: 'XXL', cm: '61', in_meas: '24.0', us: '7⅝', uk: '7½', eu: '61', fr: '61', it: '61', au: '7½', jp: '61', cn: '61', india: '61' } },
  { id: 'h-3xl', measureCm: 62, values: { intl: '3XL', cm: '62', in_meas: '24.4', us: '7¾', uk: '7⅝', eu: '62', fr: '62', it: '62', au: '7⅝', jp: '62', cn: '62', india: '62' } },
  { id: 'h-4xl', measureCm: 63, values: { intl: '4XL', cm: '63', in_meas: '24.8', us: '7⅞', uk: '7¾', eu: '63', fr: '63', it: '63', au: '7¾', jp: '63', cn: '63', india: '63' } },
];

const gloveRows: SizeRow[] = [
  { id: 'g-6', measureCm: 15.2, values: { intl: 'XS', us: '6', uk: '6', eu: '6', fr: '6', it: '6', au: 'XS', jp: '16', cn: '160', india: 'XS', cm: '15.2', in_meas: '6.0' } },
  { id: 'g-6.5', measureCm: 16.5, values: { intl: 'XS/S', us: '6.5', uk: '6.5', eu: '6.5', fr: '6.5', it: '6.5', au: 'S', jp: '17', cn: '170', india: 'S', cm: '16.5', in_meas: '6.5' } },
  { id: 'g-7', measureCm: 17.8, values: { intl: 'S', us: '7', uk: '7', eu: '7', fr: '7', it: '7', au: 'S', jp: '18', cn: '180', india: 'S', cm: '17.8', in_meas: '7.0' } },
  { id: 'g-7.5', measureCm: 19.0, values: { intl: 'S/M', us: '7.5', uk: '7.5', eu: '7.5', fr: '7.5', it: '7.5', au: 'M', jp: '19', cn: '190', india: 'M', cm: '19.0', in_meas: '7.5' } },
  { id: 'g-8', measureCm: 20.3, values: { intl: 'M', us: '8', uk: '8', eu: '8', fr: '8', it: '8', au: 'M', jp: '20', cn: '200', india: 'M', cm: '20.3', in_meas: '8.0' } },
  { id: 'g-8.5', measureCm: 21.6, values: { intl: 'M/L', us: '8.5', uk: '8.5', eu: '8.5', fr: '8.5', it: '8.5', au: 'L', jp: '21', cn: '210', india: 'L', cm: '21.6', in_meas: '8.5' } },
  { id: 'g-9', measureCm: 22.9, values: { intl: 'L', us: '9', uk: '9', eu: '9', fr: '9', it: '9', au: 'L', jp: '23', cn: '220', india: 'L', cm: '22.9', in_meas: '9.0' } },
  { id: 'g-9.5', measureCm: 24.1, values: { intl: 'L/XL', us: '9.5', uk: '9.5', eu: '9.5', fr: '9.5', it: '9.5', au: 'XL', jp: '24', cn: '230', india: 'XL', cm: '24.1', in_meas: '9.5' } },
  { id: 'g-10', measureCm: 25.4, values: { intl: 'XL', us: '10', uk: '10', eu: '10', fr: '10', it: '10', au: 'XL', jp: '25', cn: '240', india: 'XL', cm: '25.4', in_meas: '10.0' } },
  { id: 'g-11', measureCm: 27.9, values: { intl: 'XXL', us: '11', uk: '11', eu: '11', fr: '11', it: '11', au: 'XXL', jp: '27', cn: '260', india: 'XXL', cm: '27.9', in_meas: '11.0' } },
];

const beltRows: SizeRow[] = [
  { id: 'b-28', measureCm: 75, values: { intl: 'XS', us: '30', uk: '30', eu: '75', it: '75', fr: '75', au: '30', jp: '75', cn: '95', india: '30', cm: '75', in_meas: '29.5' } },
  { id: 'b-30', measureCm: 80, values: { intl: 'S', us: '32', uk: '32', eu: '80', it: '80', fr: '80', au: '32', jp: '80', cn: '100', india: '32', cm: '80', in_meas: '31.5' } },
  { id: 'b-32', measureCm: 85, values: { intl: 'M', us: '34', uk: '34', eu: '85', it: '85', fr: '85', au: '34', jp: '85', cn: '105', india: '34', cm: '85', in_meas: '33.5' } },
  { id: 'b-34', measureCm: 90, values: { intl: 'M/L', us: '36', uk: '36', eu: '90', it: '90', fr: '90', au: '36', jp: '90', cn: '110', india: '36', cm: '90', in_meas: '35.4' } },
  { id: 'b-36', measureCm: 95, values: { intl: 'L', us: '38', uk: '38', eu: '95', it: '95', fr: '95', au: '38', jp: '95', cn: '115', india: '38', cm: '95', in_meas: '37.4' } },
  { id: 'b-38', measureCm: 100, values: { intl: 'XL', us: '40', uk: '40', eu: '100', it: '100', fr: '100', au: '40', jp: '100', cn: '120', india: '40', cm: '100', in_meas: '39.4' } },
  { id: 'b-40', measureCm: 105, values: { intl: 'XXL', us: '42', uk: '42', eu: '105', it: '105', fr: '105', au: '42', jp: '105', cn: '125', india: '42', cm: '105', in_meas: '41.3' } },
  { id: 'b-42', measureCm: 110, values: { intl: '3XL', us: '44', uk: '44', eu: '110', it: '110', fr: '110', au: '44', jp: '110', cn: '130', india: '44', cm: '110', in_meas: '43.3' } },
  { id: 'b-44', measureCm: 115, values: { intl: '4XL', us: '46', uk: '46', eu: '115', it: '115', fr: '115', au: '46', jp: '115', cn: '135', india: '46', cm: '115', in_meas: '45.3' } },
];

export const hatDataset: CategoryDataset = {
  category: 'hat',
  label: 'Hats / Caps',
  shortLabel: 'Hats',
  subCategories: [
    {
      id: 'standard',
      label: 'Headwear',
      measureLabel: 'Head Circumference',
      measureUnit: 'cm',
      rulerMinCm: 53,
      rulerMaxCm: 63,
      rulerStepCm: 0.5,
      regions: ['us', 'uk', 'eu', 'cm', 'in_meas', 'intl', 'jp', 'cn', 'au', 'india'],
      defaultFrom: 'cm',
      defaultTo: 'us',
      rows: hatRows,
    },
  ],
};

export const gloveDataset: CategoryDataset = {
  category: 'glove',
  label: 'Gloves',
  shortLabel: 'Gloves',
  subCategories: [
    {
      id: 'standard',
      label: 'Palm Circumference',
      measureLabel: 'Hand Palm Circumference',
      measureUnit: 'cm',
      rulerMinCm: 15.2,
      rulerMaxCm: 27.9,
      rulerStepCm: 0.2,
      regions: ['us', 'uk', 'eu', 'intl', 'cm', 'in_meas', 'jp', 'cn', 'au', 'india'],
      defaultFrom: 'intl',
      defaultTo: 'cm',
      rows: gloveRows,
    },
  ],
};

export const beltDataset: CategoryDataset = {
  category: 'belt',
  label: 'Belts',
  shortLabel: 'Belts',
  subCategories: [
    {
      id: 'standard',
      label: 'Waist Belt Size',
      measureLabel: 'Waist / Belt Length',
      measureUnit: 'cm',
      rulerMinCm: 75,
      rulerMaxCm: 115,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'cm', 'in_meas', 'intl', 'it', 'fr', 'jp', 'cn', 'india'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: beltRows,
    },
  ],
};
