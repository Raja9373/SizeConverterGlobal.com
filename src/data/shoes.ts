import type { CategoryDataset, SizeRow } from './types';

function makeIn(cm: number): string {
  return (cm / 2.54).toFixed(2);
}

const menShoes: SizeRow[] = [
  { id: 'm6', measureCm: 24.0, values: { us: '6', uk: '5.5', eu: '39', cm: '24.0', in_meas: makeIn(24.0), jp: '24', cn: '38', au: '5.5', it: '38', fr: '39', india: '5.5' } },
  { id: 'm6.5', measureCm: 24.4, values: { us: '6.5', uk: '6', eu: '39.5', cm: '24.4', in_meas: makeIn(24.4), jp: '24.5', cn: '39', au: '6', it: '38.5', fr: '39.5', india: '6' } },
  { id: 'm7', measureCm: 24.8, values: { us: '7', uk: '6', eu: '40', cm: '24.8', in_meas: makeIn(24.8), jp: '25', cn: '39.5', au: '6', it: '39', fr: '40', india: '6' } },
  { id: 'm7.5', measureCm: 25.2, values: { us: '7.5', uk: '6.5', eu: '40.5', cm: '25.2', in_meas: makeIn(25.2), jp: '25.5', cn: '40', au: '6.5', it: '39.5', fr: '40.5', india: '6.5' } },
  { id: 'm8', measureCm: 25.6, values: { us: '8', uk: '7', eu: '41', cm: '25.6', in_meas: makeIn(25.6), jp: '26', cn: '41', au: '7', it: '40', fr: '41', india: '7' } },
  { id: 'm8.5', measureCm: 26.0, values: { us: '8.5', uk: '7.5', eu: '42', cm: '26.0', in_meas: makeIn(26.0), jp: '26.5', cn: '41.5', au: '7.5', it: '41', fr: '42', india: '7.5' } },
  { id: 'm9', measureCm: 26.5, values: { us: '9', uk: '8', eu: '42.5', cm: '26.5', in_meas: makeIn(26.5), jp: '27', cn: '42', au: '8', it: '41.5', fr: '42.5', india: '8' } },
  { id: 'm9.5', measureCm: 26.9, values: { us: '9.5', uk: '8.5', eu: '43', cm: '26.9', in_meas: makeIn(26.9), jp: '27.5', cn: '43', au: '8.5', it: '42', fr: '43', india: '8.5' } },
  { id: 'm10', measureCm: 27.3, values: { us: '10', uk: '9', eu: '44', cm: '27.3', in_meas: makeIn(27.3), jp: '28', cn: '43.5', au: '9', it: '43', fr: '44', india: '9' } },
  { id: 'm10.5', measureCm: 27.7, values: { us: '10.5', uk: '9.5', eu: '44.5', cm: '27.7', in_meas: makeIn(27.7), jp: '28.5', cn: '44', au: '9.5', it: '43.5', fr: '44.5', india: '9.5' } },
  { id: 'm11', measureCm: 28.2, values: { us: '11', uk: '10', eu: '45', cm: '28.2', in_meas: makeIn(28.2), jp: '29', cn: '45', au: '10', it: '44', fr: '45', india: '10' } },
  { id: 'm11.5', measureCm: 28.6, values: { us: '11.5', uk: '10.5', eu: '45.5', cm: '28.6', in_meas: makeIn(28.6), jp: '29.5', cn: '45.5', au: '10.5', it: '44.5', fr: '45.5', india: '10.5' } },
  { id: 'm12', measureCm: 29.0, values: { us: '12', uk: '11', eu: '46', cm: '29.0', in_meas: makeIn(29.0), jp: '30', cn: '46', au: '11', it: '45', fr: '46', india: '11' } },
  { id: 'm13', measureCm: 29.8, values: { us: '13', uk: '12', eu: '47.5', cm: '29.8', in_meas: makeIn(29.8), jp: '31', cn: '47.5', au: '12', it: '46.5', fr: '47.5', india: '12' } },
  { id: 'm14', measureCm: 30.7, values: { us: '14', uk: '13', eu: '48.5', cm: '30.7', in_meas: makeIn(30.7), jp: '32', cn: '48.5', au: '13', it: '47.5', fr: '48.5', india: '13' } },
  { id: 'm15', measureCm: 31.5, values: { us: '15', uk: '14', eu: '49.5', cm: '31.5', in_meas: makeIn(31.5), jp: '33', cn: '49.5', au: '14', it: '48.5', fr: '49.5', india: '14' } },
];

const womenShoes: SizeRow[] = [
  { id: 'w5', measureCm: 21.6, values: { us: '5', uk: '2.5', eu: '35', cm: '21.6', in_meas: makeIn(21.6), jp: '21.5', cn: '34.5', au: '3.5', it: '34', fr: '35', india: '2.5' } },
  { id: 'w5.5', measureCm: 22.0, values: { us: '5.5', uk: '3', eu: '35.5', cm: '22.0', in_meas: makeIn(22.0), jp: '22', cn: '35', au: '4', it: '34.5', fr: '35.5', india: '3' } },
  { id: 'w6', measureCm: 22.5, values: { us: '6', uk: '3.5', eu: '36.5', cm: '22.5', in_meas: makeIn(22.5), jp: '22.5', cn: '36', au: '4.5', it: '35.5', fr: '36.5', india: '3.5' } },
  { id: 'w6.5', measureCm: 23.0, values: { us: '6.5', uk: '4', eu: '37', cm: '23.0', in_meas: makeIn(23.0), jp: '23', cn: '36.5', au: '5', it: '36', fr: '37', india: '4' } },
  { id: 'w7', measureCm: 23.4, values: { us: '7', uk: '4.5', eu: '37.5', cm: '23.4', in_meas: makeIn(23.4), jp: '23.5', cn: '37', au: '5.5', it: '36.5', fr: '37.5', india: '4.5' } },
  { id: 'w7.5', measureCm: 23.8, values: { us: '7.5', uk: '5', eu: '38', cm: '23.8', in_meas: makeIn(23.8), jp: '24', cn: '38', au: '6', it: '37', fr: '38', india: '5' } },
  { id: 'w8', measureCm: 24.2, values: { us: '8', uk: '5.5', eu: '39', cm: '24.2', in_meas: makeIn(24.2), jp: '24.5', cn: '38.5', au: '6.5', it: '38', fr: '39', india: '5.5' } },
  { id: 'w8.5', measureCm: 24.6, values: { us: '8.5', uk: '6', eu: '39.5', cm: '24.6', in_meas: makeIn(24.6), jp: '25', cn: '39', au: '7', it: '38.5', fr: '39.5', india: '6' } },
  { id: 'w9', measureCm: 25.0, values: { us: '9', uk: '6.5', eu: '40', cm: '25.0', in_meas: makeIn(25.0), jp: '25.5', cn: '40', au: '7.5', it: '39', fr: '40', india: '6.5' } },
  { id: 'w9.5', measureCm: 25.5, values: { us: '9.5', uk: '7', eu: '41', cm: '25.5', in_meas: makeIn(25.5), jp: '26', cn: '40.5', au: '8', it: '40', fr: '41', india: '7' } },
  { id: 'w10', measureCm: 25.9, values: { us: '10', uk: '7.5', eu: '41.5', cm: '25.9', in_meas: makeIn(25.9), jp: '26.5', cn: '41', au: '8.5', it: '40.5', fr: '41.5', india: '7.5' } },
  { id: 'w10.5', measureCm: 26.3, values: { us: '10.5', uk: '8', eu: '42', cm: '26.3', in_meas: makeIn(26.3), jp: '27', cn: '42', au: '9', it: '41', fr: '42', india: '8' } },
  { id: 'w11', measureCm: 26.7, values: { us: '11', uk: '8.5', eu: '43', cm: '26.7', in_meas: makeIn(26.7), jp: '27.5', cn: '42.5', au: '9.5', it: '42', fr: '43', india: '8.5' } },
  { id: 'w12', measureCm: 27.6, values: { us: '12', uk: '9.5', eu: '44', cm: '27.6', in_meas: makeIn(27.6), jp: '28.5', cn: '43.5', au: '10.5', it: '43', fr: '44', india: '9.5' } },
];

const kidsShoes: SizeRow[] = [
  { id: 'k10.5', measureCm: 16.5, values: { us: '10.5C', uk: '10', eu: '27.5', cm: '16.5', in_meas: makeIn(16.5), jp: '16.5', cn: '27', au: '10', it: '27', fr: '27.5', india: '10' } },
  { id: 'k11', measureCm: 17.0, values: { us: '11C', uk: '10.5', eu: '28', cm: '17.0', in_meas: makeIn(17.0), jp: '17', cn: '28', au: '10.5', it: '27.5', fr: '28', india: '10.5' } },
  { id: 'k12', measureCm: 17.8, values: { us: '12C', uk: '11', eu: '29.5', cm: '17.8', in_meas: makeIn(17.8), jp: '18', cn: '29', au: '11', it: '29', fr: '29.5', india: '11' } },
  { id: 'k13', measureCm: 18.7, values: { us: '13C', uk: '12', eu: '31', cm: '18.7', in_meas: makeIn(18.7), jp: '19', cn: '30.5', au: '12', it: '30.5', fr: '31', india: '12' } },
  { id: 'k1y', measureCm: 19.7, values: { us: '1Y', uk: '13', eu: '32', cm: '19.7', in_meas: makeIn(19.7), jp: '20', cn: '32', au: '13', it: '31.5', fr: '32', india: '13' } },
  { id: 'k2y', measureCm: 20.5, values: { us: '2Y', uk: '1', eu: '33.5', cm: '20.5', in_meas: makeIn(20.5), jp: '20.5', cn: '33', au: '1', it: '33', fr: '33.5', india: '1' } },
  { id: 'k3y', measureCm: 21.4, values: { us: '3Y', uk: '2', eu: '35', cm: '21.4', in_meas: makeIn(21.4), jp: '21.5', cn: '34.5', au: '2', it: '34.5', fr: '35', india: '2' } },
  { id: 'k4y', measureCm: 22.3, values: { us: '4Y', uk: '3', eu: '36', cm: '22.3', in_meas: makeIn(22.3), jp: '22.5', cn: '36', au: '3', it: '35.5', fr: '36', india: '3' } },
  { id: 'k5y', measureCm: 23.1, values: { us: '5Y', uk: '4', eu: '37.5', cm: '23.1', in_meas: makeIn(23.1), jp: '23', cn: '37', au: '4', it: '37', fr: '37.5', india: '4' } },
  { id: 'k6y', measureCm: 24.0, values: { us: '6Y', uk: '5', eu: '38.5', cm: '24.0', in_meas: makeIn(24.0), jp: '24', cn: '38', au: '5', it: '38', fr: '38.5', india: '5' } },
  { id: 'k7y', measureCm: 24.8, values: { us: '7Y', uk: '6', eu: '40', cm: '24.8', in_meas: makeIn(24.8), jp: '25', cn: '39.5', au: '6', it: '39', fr: '40', india: '6' } },
];

const toddlerShoes: SizeRow[] = [
  { id: 't1', measureCm: 8.3, values: { us: '1C', uk: '0.5', eu: '16', cm: '8.3', in_meas: makeIn(8.3), jp: '8.5', cn: '15', au: '0.5', it: '15.5', fr: '16', india: '0.5' } },
  { id: 't2', measureCm: 9.2, values: { us: '2C', uk: '1.5', eu: '17', cm: '9.2', in_meas: makeIn(9.2), jp: '9', cn: '16', au: '1.5', it: '16.5', fr: '17', india: '1.5' } },
  { id: 't3', measureCm: 10.1, values: { us: '3C', uk: '2', eu: '18', cm: '10.1', in_meas: makeIn(10.1), jp: '10', cn: '17', au: '2', it: '17.5', fr: '18', india: '2' } },
  { id: 't4', measureCm: 11.0, values: { us: '4C', uk: '3', eu: '19.5', cm: '11.0', in_meas: makeIn(11.0), jp: '11', cn: '18.5', au: '3', it: '19', fr: '19.5', india: '3' } },
  { id: 't5', measureCm: 11.9, values: { us: '5C', uk: '4', eu: '21', cm: '11.9', in_meas: makeIn(11.9), jp: '12', cn: '20', au: '4', it: '20.5', fr: '21', india: '4' } },
  { id: 't6', measureCm: 12.7, values: { us: '6C', uk: '5', eu: '22', cm: '12.7', in_meas: makeIn(12.7), jp: '12.5', cn: '21', au: '5', it: '21.5', fr: '22', india: '5' } },
  { id: 't7', measureCm: 13.6, values: { us: '7C', uk: '6', eu: '23.5', cm: '13.6', in_meas: makeIn(13.6), jp: '13.5', cn: '22.5', au: '6', it: '23', fr: '23.5', india: '6' } },
  { id: 't8', measureCm: 14.5, values: { us: '8C', uk: '7', eu: '24.5', cm: '14.5', in_meas: makeIn(14.5), jp: '14.5', cn: '24', au: '7', it: '24', fr: '24.5', india: '7' } },
  { id: 't9', measureCm: 15.3, values: { us: '9C', uk: '8', eu: '26', cm: '15.3', in_meas: makeIn(15.3), jp: '15.5', cn: '25.5', au: '8', it: '25.5', fr: '26', india: '8' } },
  { id: 't10', measureCm: 16.0, values: { us: '10C', uk: '9', eu: '27', cm: '16.0', in_meas: makeIn(16.0), jp: '16', cn: '26.5', au: '9', it: '26.5', fr: '27', india: '9' } },
];

export const shoesDataset: CategoryDataset = {
  category: 'shoes',
  label: 'Footwear',
  shortLabel: 'Shoes',
  subCategories: [
    {
      id: 'men',
      label: 'Men',
      measureLabel: 'Foot Length',
      measureUnit: 'cm',
      rulerMinCm: 24.0,
      rulerMaxCm: 31.5,
      rulerStepCm: 0.1,
      regions: ['us', 'uk', 'eu', 'cm', 'in_meas', 'jp', 'cn', 'au', 'it', 'fr', 'india'],
      defaultFrom: 'us',
      defaultTo: 'uk',
      rows: menShoes,
    },
    {
      id: 'women',
      label: 'Women',
      measureLabel: 'Foot Length',
      measureUnit: 'cm',
      rulerMinCm: 21.6,
      rulerMaxCm: 27.6,
      rulerStepCm: 0.1,
      regions: ['us', 'uk', 'eu', 'cm', 'in_meas', 'jp', 'cn', 'au', 'it', 'fr', 'india'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: womenShoes,
    },
    {
      id: 'kids',
      label: 'Kids (Youth)',
      measureLabel: 'Foot Length',
      measureUnit: 'cm',
      rulerMinCm: 16.5,
      rulerMaxCm: 24.8,
      rulerStepCm: 0.1,
      regions: ['us', 'uk', 'eu', 'cm', 'in_meas', 'jp', 'cn', 'au', 'it', 'fr', 'india'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: kidsShoes,
    },
    {
      id: 'toddler',
      label: 'Toddler / Infant',
      measureLabel: 'Foot Length',
      measureUnit: 'cm',
      rulerMinCm: 8.3,
      rulerMaxCm: 16.0,
      rulerStepCm: 0.1,
      regions: ['us', 'uk', 'eu', 'cm', 'in_meas', 'jp', 'cn', 'au', 'it', 'fr', 'india'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: toddlerShoes,
    },
  ],
};
