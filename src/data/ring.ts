import type { CategoryDataset, SizeRow } from './types';

const ringRows: SizeRow[] = [
  { id: 'r4', measureCm: 4.68, values: { us: '4', uk: 'H', au: 'H', eu: '47', it: '7', fr: '47', jp: '7', cn: '7', india: '7', cm: '4.68', in_meas: '1.84' } },
  { id: 'r4.5', measureCm: 4.80, values: { us: '4.5', uk: 'I', au: 'I', eu: '48', it: '8', fr: '48', jp: '8', cn: '8', india: '8', cm: '4.80', in_meas: '1.89' } },
  { id: 'r5', measureCm: 4.93, values: { us: '5', uk: 'J½', au: 'J½', eu: '49', it: '9', fr: '49', jp: '9', cn: '9', india: '9', cm: '4.93', in_meas: '1.94' } },
  { id: 'r5.5', measureCm: 5.06, values: { us: '5.5', uk: 'K½', au: 'K½', eu: '50.5', it: '10.5', fr: '50.5', jp: '10', cn: '10.5', india: '10.5', cm: '5.06', in_meas: '1.99' } },
  { id: 'r6', measureCm: 5.19, values: { us: '6', uk: 'L½', au: 'L½', eu: '52', it: '12', fr: '52', jp: '11', cn: '12', india: '12', cm: '5.19', in_meas: '2.04' } },
  { id: 'r6.5', measureCm: 5.31, values: { us: '6.5', uk: 'M½', au: 'M½', eu: '53', it: '13', fr: '53', jp: '13', cn: '13', india: '13', cm: '5.31', in_meas: '2.09' } },
  { id: 'r7', measureCm: 5.44, values: { us: '7', uk: 'N½', au: 'N½', eu: '54.5', it: '14.5', fr: '54.5', jp: '14', cn: '14.5', india: '14', cm: '5.44', in_meas: '2.14' } },
  { id: 'r7.5', measureCm: 5.57, values: { us: '7.5', uk: 'O½', au: 'O½', eu: '55.5', it: '15.5', fr: '55.5', jp: '15', cn: '16', india: '15.5', cm: '5.57', in_meas: '2.19' } },
  { id: 'r8', measureCm: 5.70, values: { us: '8', uk: 'P½', au: 'P½', eu: '57', it: '17', fr: '57', jp: '16', cn: '17', india: '17', cm: '5.70', in_meas: '2.24' } },
  { id: 'r8.5', measureCm: 5.83, values: { us: '8.5', uk: 'Q½', au: 'Q½', eu: '58.5', it: '18.5', fr: '58.5', jp: '17', cn: '18', india: '18', cm: '5.83', in_meas: '2.30' } },
  { id: 'r9', measureCm: 5.95, values: { us: '9', uk: 'R½', au: 'R½', eu: '59.5', it: '19.5', fr: '59.5', jp: '18', cn: '19', india: '19', cm: '5.95', in_meas: '2.34' } },
  { id: 'r9.5', measureCm: 6.08, values: { us: '9.5', uk: 'S½', au: 'S½', eu: '61', it: '21', fr: '61', jp: '19', cn: '20.5', india: '20.5', cm: '6.08', in_meas: '2.39' } },
  { id: 'r10', measureCm: 6.21, values: { us: '10', uk: 'T½', au: 'T½', eu: '62', it: '22', fr: '62', jp: '20', cn: '22', india: '22', cm: '6.21', in_meas: '2.44' } },
  { id: 'r10.5', measureCm: 6.34, values: { us: '10.5', uk: 'U½', au: 'U½', eu: '63.5', it: '23.5', fr: '63.5', jp: '22', cn: '23', india: '23', cm: '6.34', in_meas: '2.50' } },
  { id: 'r11', measureCm: 6.46, values: { us: '11', uk: 'V½', au: 'V½', eu: '64.5', it: '24.5', fr: '64.5', jp: '23', cn: '24', india: '24', cm: '6.46', in_meas: '2.54' } },
  { id: 'r12', measureCm: 6.72, values: { us: '12', uk: 'X½', au: 'X½', eu: '67', it: '27', fr: '67', jp: '25', cn: '26', india: '27', cm: '6.72', in_meas: '2.65' } },
  { id: 'r13', measureCm: 6.97, values: { us: '13', uk: 'Z', au: 'Z', eu: '70', it: '30', fr: '70', jp: '27', cn: '28', india: '29', cm: '6.97', in_meas: '2.74' } },
];

export const ringDataset: CategoryDataset = {
  category: 'ring',
  label: 'Ring Sizes',
  shortLabel: 'Rings',
  subCategories: [
    {
      id: 'standard',
      label: 'Standard Rings',
      measureLabel: 'Inside Circumference',
      measureUnit: 'cm',
      rulerMinCm: 4.68,
      rulerMaxCm: 6.97,
      rulerStepCm: 0.05,
      regions: ['us', 'uk', 'au', 'eu', 'it', 'fr', 'jp', 'cn', 'india', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'uk',
      rows: ringRows,
    },
  ],
};
