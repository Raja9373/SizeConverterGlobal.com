import type { CategoryDataset, SizeRow } from './types';

/**
 * Baby, Toddler & Kids Clothing (Newborn/Preemie -> 5T, Kids 4 -> 16)
 * Across US, UK, EU (height cm 50–170), JP, AU, CN, and IN (India) with Weight (kg/lbs) & Height (cm/in).
 */
const BABY_TODDLER_CLOTHING_ROWS: SizeRow[] = [
  { id: 'bt-preemie', measureCm: 46, measureNote: 'Height 43–48 cm (17–19") · Weight 2.0–2.7 kg (4.4–6 lbs)', values: { us: 'Preemie', uk: 'Early Baby', eu: '44–48 cm', jp: '45 cm', au: '00000', cn: '48/40', india: 'Preemie', cm: '46 cm', in_meas: '18.0"' } },
  { id: 'bt-nb', measureCm: 50, measureNote: 'Height 48–54 cm (19–21") · Weight 2.7–4.0 kg (6–9 lbs)', values: { us: 'Newborn', uk: 'Newborn', eu: '50 cm', jp: '50 cm', au: '0000', cn: '52/40', india: '0–1M (NB)', cm: '50 cm', in_meas: '19.7"' } },
  { id: 'bt-0-3m', measureCm: 56, measureNote: 'Height 54–62 cm (21–24") · Weight 4.0–5.7 kg (9–12.5 lbs)', values: { us: '0–3M', uk: '0–3M', eu: '56–62 cm', jp: '60 cm', au: '000', cn: '59/44', india: '0–3M', cm: '56 cm', in_meas: '22.0"' } },
  { id: 'bt-3-6m', measureCm: 65, measureNote: 'Height 62–68 cm (24–27") · Weight 5.7–7.5 kg (12.5–16.5 lbs)', values: { us: '3–6M', uk: '3–6M', eu: '62–68 cm', jp: '65 cm', au: '00', cn: '66/48', india: '3–6M', cm: '65 cm', in_meas: '25.6"' } },
  { id: 'bt-6-12m', measureCm: 74, measureNote: 'Height 68–78 cm (27–31") · Weight 7.5–10.0 kg (16.5–22 lbs)', values: { us: '6–12M', uk: '6–12M', eu: '74–80 cm', jp: '75 cm', au: '0', cn: '73/48', india: '6–12M', cm: '74 cm', in_meas: '29.1"' } },
  { id: 'bt-12-18m', measureCm: 80, measureNote: 'Height 78–83 cm (31–33") · Weight 10.0–11.5 kg (22–25 lbs)', values: { us: '12–18M', uk: '12–18M', eu: '80–86 cm', jp: '80 cm', au: '1', cn: '80/48', india: '12–18M', cm: '80 cm', in_meas: '31.5"' } },
  { id: 'bt-18-24m', measureCm: 86, measureNote: 'Height 83–89 cm (33–35") · Weight 11.5–13.0 kg (25–29 lbs)', values: { us: '18–24M', uk: '18–24M', eu: '86–92 cm', jp: '85 cm', au: '1–2', cn: '90/52', india: '18–24M', cm: '86 cm', in_meas: '33.9"' } },
  { id: 'bt-2t', measureCm: 92, measureNote: 'Height 89–94 cm (35–37") · Weight 13–14.5 kg (29–32 lbs)', values: { us: '2T', uk: '2–3 Yrs', eu: '92 cm', jp: '90 cm', au: '2', cn: '90/52', india: '2 Yrs', cm: '92 cm', in_meas: '36.2"' } },
  { id: 'bt-3t', measureCm: 98, measureNote: 'Height 94–100 cm (37–39") · Weight 14.5–16 kg (32–35 lbs)', values: { us: '3T', uk: '3–4 Yrs', eu: '98 cm', jp: '95 cm', au: '3', cn: '100/56', india: '3 Yrs', cm: '98 cm', in_meas: '38.6"' } },
  { id: 'bt-4t', measureCm: 104, measureNote: 'Height 100–107 cm (39–42") · Weight 16–18 kg (35–40 lbs)', values: { us: '4T', uk: '4–5 Yrs', eu: '104 cm', jp: '100 cm', au: '4', cn: '110/56', india: '4 Yrs', cm: '104 cm', in_meas: '40.9"' } },
  { id: 'bt-5t', measureCm: 110, measureNote: 'Height 107–113 cm (42–44.5") · Weight 18–20 kg (40–44 lbs)', values: { us: '5T', uk: '5–6 Yrs', eu: '110 cm', jp: '110 cm', au: '5', cn: '110/60', india: '5 Yrs', cm: '110 cm', in_meas: '43.3"' } },
];

const KIDS_CLOTHING_ROWS: SizeRow[] = [
  { id: 'kc-4', measureCm: 104, measureNote: 'Height 102–108 cm · Weight 16–18 kg (35–40 lbs)', values: { us: '4 (XS)', uk: '4–5Y', eu: '104–110', jp: '110', au: '4', cn: '110', india: '4–5Y (22")', cm: '104 cm', in_meas: '41.0"' } },
  { id: 'kc-5', measureCm: 110, measureNote: 'Height 108–114 cm · Weight 18–20 kg (40–44 lbs)', values: { us: '5 (XS)', uk: '5–6Y', eu: '110–116', jp: '115', au: '5', cn: '115', india: '5–6Y (24")', cm: '110 cm', in_meas: '43.3"' } },
  { id: 'kc-6', measureCm: 116, measureNote: 'Height 114–120 cm · Weight 20–23 kg (44–51 lbs)', values: { us: '6 (S)', uk: '6–7Y', eu: '116–122', jp: '120', au: '6', cn: '120', india: '6–7Y (26")', cm: '116 cm', in_meas: '45.7"' } },
  { id: 'kc-7', measureCm: 122, measureNote: 'Height 120–126 cm · Weight 23–26 kg (51–57 lbs)', values: { us: '7 (S)', uk: '7–8Y', eu: '122–128', jp: '125', au: '7', cn: '130', india: '7–8Y (28")', cm: '122 cm', in_meas: '48.0"' } },
  { id: 'kc-8', measureCm: 128, measureNote: 'Height 126–134 cm · Weight 26–30 kg (57–66 lbs)', values: { us: '8 (M)', uk: '8–9Y', eu: '128–134', jp: '130', au: '8', cn: '130', india: '8–9Y (30")', cm: '128 cm', in_meas: '50.4"' } },
  { id: 'kc-10', measureCm: 140, measureNote: 'Height 135–143 cm · Weight 30–36 kg (66–79 lbs)', values: { us: '10 (M/L)', uk: '10–11Y', eu: '140', jp: '140', au: '10', cn: '140', india: '10–11Y (32")', cm: '140 cm', in_meas: '55.1"' } },
  { id: 'kc-12', measureCm: 152, measureNote: 'Height 144–153 cm · Weight 36–43 kg (79–95 lbs)', values: { us: '12 (L)', uk: '12–13Y', eu: '152', jp: '150', au: '12', cn: '150', india: '12–13Y (34")', cm: '152 cm', in_meas: '59.8"' } },
  { id: 'kc-14', measureCm: 162, measureNote: 'Height 154–163 cm · Weight 43–52 kg (95–115 lbs)', values: { us: '14 (XL)', uk: '13–14Y', eu: '158–164', jp: '160', au: '14', cn: '160', india: '14–15Y (36")', cm: '162 cm', in_meas: '63.8"' } },
  { id: 'kc-16', measureCm: 170, measureNote: 'Height 164–172 cm · Weight 52–60 kg (115–132 lbs)', values: { us: '16 (XXL)', uk: '15–16Y', eu: '170', jp: '170', au: '16', cn: '170', india: '15–16Y (38")', cm: '170 cm', in_meas: '66.9"' } },
];

/**
 * Baby, Toddler & Kids Footwear (Crib 0–12M -> Toddler 1C–10C -> Little Kid 10.5C–3Y -> Big Kid 3.5Y–7Y)
 */
const BABY_TODDLER_SHOES_ROWS: SizeRow[] = [
  { id: 'bs-0c', measureCm: 7.9, measureNote: 'Age 0–3M (Crib) · Allow +0.5 cm room', values: { us: '0C', uk: '0', eu: '15', jp: '8.0', india: '0', cm: '7.9 cm', in_meas: '3.1"' } },
  { id: 'bs-1c', measureCm: 8.9, measureNote: 'Age 3–6M (Crib) · Allow +0.5 cm room', values: { us: '1C', uk: '0.5', eu: '16', jp: '9.0', india: '0.5', cm: '8.9 cm', in_meas: '3.5"' } },
  { id: 'bs-2c', measureCm: 9.8, measureNote: 'Age 6–9M (Crib) · Allow +0.5–0.8 cm room', values: { us: '2C', uk: '1', eu: '17', jp: '9.5', india: '1', cm: '9.8 cm', in_meas: '3.9"' } },
  { id: 'bs-3c', measureCm: 10.6, measureNote: 'Age 9–12M (Crib/Walker) · Allow +0.8 cm room', values: { us: '3C', uk: '2', eu: '18', jp: '10.5', india: '2', cm: '10.6 cm', in_meas: '4.2"' } },
  { id: 'bs-4c', measureCm: 11.4, measureNote: 'Age 12–18M (Toddler) · Allow +0.8–1.0 cm room', values: { us: '4C', uk: '3', eu: '19', jp: '11.5', india: '3', cm: '11.4 cm', in_meas: '4.5"' } },
  { id: 'bs-5c', measureCm: 12.1, measureNote: 'Age 18–24M (Toddler) · Allow +0.8–1.0 cm room', values: { us: '5C', uk: '4', eu: '20', jp: '12.0', india: '4', cm: '12.1 cm', in_meas: '4.8"' } },
  { id: 'bs-6c', measureCm: 13.0, measureNote: 'Age 2 yrs (Toddler) · Allow +0.8–1.0 cm room', values: { us: '6C', uk: '5', eu: '22', jp: '13.0', india: '5', cm: '13.0 cm', in_meas: '5.1"' } },
  { id: 'bs-7c', measureCm: 13.8, measureNote: 'Age 2.5 yrs (Toddler) · Allow +1.0 cm room', values: { us: '7C', uk: '6', eu: '23', jp: '14.0', india: '6', cm: '13.8 cm', in_meas: '5.4"' } },
  { id: 'bs-8c', measureCm: 14.6, measureNote: 'Age 3 yrs (Toddler) · Allow +1.0 cm room', values: { us: '8C', uk: '7', eu: '24', jp: '14.5', india: '7', cm: '14.6 cm', in_meas: '5.8"' } },
  { id: 'bs-9c', measureCm: 15.6, measureNote: 'Age 3.5 yrs (Toddler) · Allow +1.0 cm room', values: { us: '9C', uk: '8', eu: '25', jp: '15.5', india: '8', cm: '15.6 cm', in_meas: '6.1"' } },
  { id: 'bs-10c', measureCm: 16.5, measureNote: 'Age 4 yrs (Toddler) · Allow +1.0 cm room', values: { us: '10C', uk: '9', eu: '27', jp: '16.5', india: '9', cm: '16.5 cm', in_meas: '6.5"' } },
];

const KIDS_SHOES_ROWS: SizeRow[] = [
  { id: 'ks-10.5c', measureCm: 16.8, measureNote: 'Little Kid · Age 4–4.5 yrs · +1.0 cm growth room', values: { us: '10.5C', uk: '9.5', eu: '27.5', jp: '16.8', india: '9.5', cm: '16.8 cm', in_meas: '6.6"' } },
  { id: 'ks-11c', measureCm: 17.3, measureNote: 'Little Kid · Age 4.5–5 yrs · +1.0 cm growth room', values: { us: '11C', uk: '10', eu: '28', jp: '17.3', india: '10', cm: '17.3 cm', in_meas: '6.8"' } },
  { id: 'ks-12c', measureCm: 18.1, measureNote: 'Little Kid · Age 5–6 yrs · +1.0 cm growth room', values: { us: '12C', uk: '11', eu: '29.5', jp: '18.0', india: '11', cm: '18.1 cm', in_meas: '7.1"' } },
  { id: 'ks-13c', measureCm: 19.0, measureNote: 'Little Kid · Age 6–7 yrs · +1.0 cm growth room', values: { us: '13C', uk: '12', eu: '31', jp: '19.0', india: '12', cm: '19.0 cm', in_meas: '7.5"' } },
  { id: 'ks-1y', measureCm: 19.7, measureNote: 'Little Kid · Age 7 yrs · +1.0 cm growth room', values: { us: '1Y', uk: '13', eu: '32', jp: '20.0', india: '13', cm: '19.7 cm', in_meas: '7.8"' } },
  { id: 'ks-2y', measureCm: 20.6, measureNote: 'Little Kid · Age 7.5–8 yrs · +1.0 cm growth room', values: { us: '2Y', uk: '1', eu: '33.5', jp: '21.0', india: '1', cm: '20.6 cm', in_meas: '8.1"' } },
  { id: 'ks-3y', measureCm: 21.6, measureNote: 'Little Kid · Age 8–9 yrs · +1.0 cm growth room', values: { us: '3Y', uk: '2', eu: '35', jp: '22.0', india: '2', cm: '21.6 cm', in_meas: '8.5"' } },
  { id: 'ks-3.5y', measureCm: 22.2, measureNote: 'Big Kid · Age 9 yrs · Youth/Women overlap begins', values: { us: '3.5Y', uk: '3', eu: '35.5', jp: '22.5', india: '3', cm: '22.2 cm', in_meas: '8.7"' } },
  { id: 'ks-4y', measureCm: 22.9, measureNote: 'Big Kid · Age 9.5–10 yrs (= Women US 5.5)', values: { us: '4Y', uk: '3.5', eu: '36', jp: '23.0', india: '3.5', cm: '22.9 cm', in_meas: '9.0"' } },
  { id: 'ks-5y', measureCm: 23.7, measureNote: 'Big Kid · Age 10–11 yrs (= Women US 6.5)', values: { us: '5Y', uk: '4.5', eu: '37.5', jp: '23.5', india: '4.5', cm: '23.7 cm', in_meas: '9.3"' } },
  { id: 'ks-6y', measureCm: 24.4, measureNote: 'Big Kid · Age 11–12 yrs (= Women US 7.5)', values: { us: '6Y', uk: '5.5', eu: '38.5', jp: '24.0', india: '5.5', cm: '24.4 cm', in_meas: '9.6"' } },
  { id: 'ks-7y', measureCm: 25.4, measureNote: 'Big Kid · Age 12–13 yrs (= Women US 8.5 / Men 7)', values: { us: '7Y', uk: '6', eu: '40', jp: '25.0', india: '6', cm: '25.4 cm', in_meas: '10.0"' } },
];

export const kidsDataset: CategoryDataset = {
  category: 'kids',
  label: 'Kids & Baby',
  shortLabel: 'Kids',
  subCategories: [
    {
      id: 'baby-clothes',
      label: 'Baby & Toddler Clothes',
      measureLabel: 'Baby Height',
      measureUnit: 'cm',
      rulerMinCm: 46,
      rulerMaxCm: 110,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'jp', 'au', 'cn', 'india', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: BABY_TODDLER_CLOTHING_ROWS,
    },
    {
      id: 'kids-clothes',
      label: 'Kids Clothes (4–16)',
      measureLabel: 'Child Height',
      measureUnit: 'cm',
      rulerMinCm: 104,
      rulerMaxCm: 170,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'jp', 'au', 'cn', 'india', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: KIDS_CLOTHING_ROWS,
    },
    {
      id: 'baby-shoes',
      label: 'Baby & Toddler Shoes',
      measureLabel: 'Foot Length',
      measureUnit: 'cm',
      rulerMinCm: 7.9,
      rulerMaxCm: 16.5,
      rulerStepCm: 0.2,
      regions: ['us', 'uk', 'eu', 'jp', 'india', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: BABY_TODDLER_SHOES_ROWS,
    },
    {
      id: 'kids-shoes',
      label: 'Little & Big Kid Shoes',
      measureLabel: 'Foot Length',
      measureUnit: 'cm',
      rulerMinCm: 16.8,
      rulerMaxCm: 25.4,
      rulerStepCm: 0.2,
      regions: ['us', 'uk', 'eu', 'jp', 'india', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: KIDS_SHOES_ROWS,
    },
  ],
};

/**
 * Maternity Sizing (Pre-pregnancy size -> Maternity size across US, UK, EU, AU, IN XS–4XL / 0–26)
 */
const MATERNITY_ROWS: SizeRow[] = [
  { id: 'mat-xs', measureCm: 84, measureNote: 'Pre-pregnancy US 0–2 · Bust 81–86 cm · Hip 89–94 cm', values: { us: 'XS (0–2)', uk: '4–6', eu: '32–34', au: '4–6', india: 'XS / 32–34"', intl: 'XS', cm: '84 cm', in_meas: '33.0"' } },
  { id: 'mat-s', measureCm: 89, measureNote: 'Pre-pregnancy US 4–6 · Bust 86–91 cm · Hip 94–99 cm', values: { us: 'S (4–6)', uk: '8–10', eu: '36–38', au: '8–10', india: 'S / 34–36"', intl: 'S', cm: '89 cm', in_meas: '35.0"' } },
  { id: 'mat-m', measureCm: 97, measureNote: 'Pre-pregnancy US 8–10 · Bust 94–99 cm · Hip 102–107 cm', values: { us: 'M (8–10)', uk: '12–14', eu: '40–42', au: '12–14', india: 'M / 38"', intl: 'M', cm: '97 cm', in_meas: '38.0"' } },
  { id: 'mat-l', measureCm: 104, measureNote: 'Pre-pregnancy US 12–14 · Bust 102–107 cm · Hip 109–114 cm', values: { us: 'L (12–14)', uk: '16–18', eu: '44–46', au: '16–18', india: 'L / 40–42"', intl: 'L', cm: '104 cm', in_meas: '41.0"' } },
  { id: 'mat-xl', measureCm: 112, measureNote: 'Pre-pregnancy US 16 · Bust 109–114 cm · Hip 117–122 cm', values: { us: 'XL (16)', uk: '20', eu: '48', au: '20', india: 'XL / 44"', intl: 'XL', cm: '112 cm', in_meas: '44.0"' } },
  { id: 'mat-2xl', measureCm: 122, measureNote: 'Pre-pregnancy US 18–20 · Bust 119–124 cm · Hip 127–132 cm', values: { us: '2XL (18–20)', uk: '22–24', eu: '50–52', au: '22–24', india: 'XXL / 48"', intl: '2XL', cm: '122 cm', in_meas: '48.0"' } },
  { id: 'mat-3xl', measureCm: 132, measureNote: 'Pre-pregnancy US 22–24 · Bust 130–135 cm · Hip 137–142 cm', values: { us: '3XL (22–24)', uk: '26–28', eu: '54–56', au: '26–28', india: '3XL / 52"', intl: '3XL', cm: '132 cm', in_meas: '52.0"' } },
  { id: 'mat-4xl', measureCm: 142, measureNote: 'Pre-pregnancy US 26 · Bust 140–145 cm · Hip 147–152 cm', values: { us: '4XL (26)', uk: '30', eu: '58', au: '30', india: '4XL / 56"', intl: '4XL', cm: '142 cm', in_meas: '56.0"' } },
];

export const MATERNITY_TRIMESTER_GUIDE = [
  { stage: '1st Trimester (Weeks 1–12)', bandShift: 'Same band or +1 hook', cupShift: 'Same cup to +1 cup', bellyNote: 'Regular jeans with belly band extender work comfortably.' },
  { stage: '2nd Trimester (Weeks 13–27)', bandShift: '+1 band size (e.g., 34 → 36)', cupShift: '+1 to +2 cups', bellyNote: 'Switch to over-the-belly or under-the-belly maternity panels.' },
  { stage: '3rd Trimester (Weeks 28–40)', bandShift: '+1 to +2 bands (+extender)', cupShift: '+2 cups', bellyNote: 'Ribcage expands 2–5 cm; wireless nursing bras add comfort.' },
  { stage: 'Postpartum / Nursing', bandShift: 'Start snug, drops to pre-preg', cupShift: '+1 to +2 cups when feeding', bellyNote: 'Fit nursing bras on the loosest hook with room for breast pads.' },
];

export const maternityDataset: CategoryDataset = {
  category: 'maternity',
  label: 'Maternity',
  shortLabel: 'Maternity',
  subCategories: [
    {
      id: 'maternity-apparel',
      label: 'Pre-Pregnancy → Maternity',
      measureLabel: 'Pre-Pregnancy Bust',
      measureUnit: 'cm',
      rulerMinCm: 84,
      rulerMaxCm: 142,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'au', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'uk',
      rows: MATERNITY_ROWS,
    },
  ],
};

/**
 * Petite & Tall Sizing (Petite 5'4" / 163 cm & under, Tall 5'9" / 175 cm & above)
 */
const PETITE_ROWS: SizeRow[] = [
  { id: 'pet-0p', measureCm: 81, measureNote: 'Height ≤5\'4" (163 cm) · Short inseam 27–28" (69–71 cm)', values: { us: '0P', uk: '4P', eu: '32P', au: '4P', intl: 'XXSP', cm: '81 cm', in_meas: '32.0"' } },
  { id: 'pet-2p', measureCm: 84, measureNote: 'Height ≤5\'4" · Short inseam 27–28" · Sleeve -1.25"', values: { us: '2P', uk: '6P', eu: '34P', au: '6P', intl: 'XSP', cm: '84 cm', in_meas: '33.0"' } },
  { id: 'pet-4p', measureCm: 86, measureNote: 'Height ≤5\'4" · Short inseam 27–28" · Shorter torso', values: { us: '4P', uk: '8P', eu: '36P', au: '8P', intl: 'SP', cm: '86 cm', in_meas: '34.0"' } },
  { id: 'pet-6p', measureCm: 89, measureNote: 'Height ≤5\'4" · Short inseam 27–28" · Sleeve -1.25"', values: { us: '6P', uk: '10P', eu: '38P', au: '10P', intl: 'SP / MP', cm: '89 cm', in_meas: '35.0"' } },
  { id: 'pet-8p', measureCm: 91, measureNote: 'Height ≤5\'4" · Short inseam 27.5–28.5" (70–72 cm)', values: { us: '8P', uk: '12P', eu: '40P', au: '12P', intl: 'MP', cm: '91 cm', in_meas: '36.0"' } },
  { id: 'pet-10p', measureCm: 95, measureNote: 'Height ≤5\'4" · Short inseam 27.5–28.5"', values: { us: '10P', uk: '14P', eu: '42P', au: '14P', intl: 'MP / LP', cm: '95 cm', in_meas: '37.5"' } },
  { id: 'pet-12p', measureCm: 99, measureNote: 'Height ≤5\'4" · Short inseam 28" (71 cm)', values: { us: '12P', uk: '16P', eu: '44P', au: '16P', intl: 'LP', cm: '99 cm', in_meas: '39.0"' } },
  { id: 'pet-14p', measureCm: 103, measureNote: 'Height ≤5\'4" · Short inseam 28" (71 cm)', values: { us: '14P', uk: '18P', eu: '46P', au: '18P', intl: 'LP / XLP', cm: '103 cm', in_meas: '40.5"' } },
  { id: 'pet-16p', measureCm: 108, measureNote: 'Height ≤5\'4" · Short inseam 28" (71 cm)', values: { us: '16P', uk: '20P', eu: '48P', au: '20P', intl: 'XLP', cm: '108 cm', in_meas: '42.5"' } },
  { id: 'pet-18p', measureCm: 113, measureNote: 'Height ≤5\'4" · Short inseam 28" (71 cm)', values: { us: '18P', uk: '22P', eu: '50P', au: '22P', intl: 'XXLP', cm: '113 cm', in_meas: '44.5"' } },
];

const TALL_ROWS: SizeRow[] = [
  { id: 'tl-2t', measureCm: 84, measureNote: 'Height ≥5\'9" (175 cm) · Long inseam 33–34" (84–86 cm)', values: { us: '2T (Long)', uk: '6T', eu: '34L', au: '6L', intl: 'XST', cm: '84 cm', in_meas: '33.0"' } },
  { id: 'tl-4t', measureCm: 86, measureNote: 'Height ≥5\'9" · Long 33–34" · Extra Long 36" (91 cm)', values: { us: '4T (Long)', uk: '8T', eu: '36L', au: '8L', intl: 'ST', cm: '86 cm', in_meas: '34.0"' } },
  { id: 'tl-6t', measureCm: 89, measureNote: 'Height ≥5\'9" · Sleeve +1.5" · Longer rise', values: { us: '6T (Long)', uk: '10T', eu: '38L', au: '10L', intl: 'ST / MT', cm: '89 cm', in_meas: '35.0"' } },
  { id: 'tl-8t', measureCm: 91, measureNote: 'Height ≥5\'9" · Long 33–34" · Extra Long 36"', values: { us: '8T (Long)', uk: '12T', eu: '40L', au: '12L', intl: 'MT', cm: '91 cm', in_meas: '36.0"' } },
  { id: 'tl-10t', measureCm: 95, measureNote: 'Height ≥5\'9" · Long 33–34" · Sleeve +1.5"', values: { us: '10T (Long)', uk: '14T', eu: '42L', au: '14L', intl: 'MT / LT', cm: '95 cm', in_meas: '37.5"' } },
  { id: 'tl-12t', measureCm: 99, measureNote: 'Height ≥5\'9" · Long 34" (86 cm) · Extra Long 36"', values: { us: '12T (Long)', uk: '16T', eu: '44L', au: '16L', intl: 'LT', cm: '99 cm', in_meas: '39.0"' } },
  { id: 'tl-14t', measureCm: 103, measureNote: 'Height ≥5\'9" · Long 34" (86 cm)', values: { us: '14T (Long)', uk: '18T', eu: '46L', au: '18L', intl: 'LT / XLT', cm: '103 cm', in_meas: '40.5"' } },
  { id: 'tl-16t', measureCm: 108, measureNote: 'Height ≥5\'9" · Long 34" · Extra Long 36"', values: { us: '16T (Long)', uk: '20T', eu: '48L', au: '20L', intl: 'XLT', cm: '108 cm', in_meas: '42.5"' } },
  { id: 'tl-18t', measureCm: 113, measureNote: 'Height ≥5\'9" · Long 34" · Extra Long 36"', values: { us: '18T (Long)', uk: '22T', eu: '50L', au: '22L', intl: 'XXLT', cm: '113 cm', in_meas: '44.5"' } },
];

export const INSEAM_TIERS = [
  { label: 'Short / Petite', rangeIn: '27"–28"', rangeCm: '69–71 cm', height: '5\'4" (163 cm) & under' },
  { label: 'Regular / Standard', rangeIn: '30"–31"', rangeCm: '76–79 cm', height: '5\'5"–5\'8" (165–173 cm)' },
  { label: 'Long / Tall', rangeIn: '33"–34"', rangeCm: '84–86 cm', height: '5\'9"–5\'11" (175–180 cm)' },
  { label: 'Extra Long', rangeIn: '36"', rangeCm: '91 cm', height: '6\'0" (183 cm) & above' },
];

export const petiteTallDataset: CategoryDataset = {
  category: 'petite-tall',
  label: 'Petite & Tall',
  shortLabel: 'Petite/Tall',
  subCategories: [
    {
      id: 'women-petite',
      label: 'Petite (0P–18P · ≤5\'4")',
      measureLabel: 'Bust Measure',
      measureUnit: 'cm',
      rulerMinCm: 81,
      rulerMaxCm: 113,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'au', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'uk',
      rows: PETITE_ROWS,
    },
    {
      id: 'women-tall',
      label: 'Tall (≥5\'9" · Long)',
      measureLabel: 'Bust Measure',
      measureUnit: 'cm',
      rulerMinCm: 84,
      rulerMaxCm: 113,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'au', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: TALL_ROWS,
    },
  ],
};

/**
 * Calibrated Printable Ring Sizer Dataset (US 3–13, UK F–Z, EU 44–70, IN 1–28)
 */
export interface RingCircleSpec {
  us: string;
  uk: string;
  eu: string;
  india: string;
  diameterMm: number;
  circumferenceMm: number;
}

export const RING_SIZER_CIRCLES: RingCircleSpec[] = [
  { us: '3', uk: 'F', eu: '44', india: '1', diameterMm: 14.1, circumferenceMm: 44.2 },
  { us: '4', uk: 'H', eu: '47', india: '4', diameterMm: 14.9, circumferenceMm: 46.8 },
  { us: '5', uk: 'J½', eu: '49', india: '9', diameterMm: 15.7, circumferenceMm: 49.3 },
  { us: '6', uk: 'L½', eu: '52', india: '12', diameterMm: 16.5, circumferenceMm: 51.9 },
  { us: '7', uk: 'N½', eu: '54', india: '14', diameterMm: 17.3, circumferenceMm: 54.4 },
  { us: '8', uk: 'P½', eu: '57', india: '17', diameterMm: 18.1, circumferenceMm: 57.0 },
  { us: '9', uk: 'R½', eu: '59', india: '20', diameterMm: 18.9, circumferenceMm: 59.5 },
  { us: '10', uk: 'T½', eu: '62', india: '22', diameterMm: 19.8, circumferenceMm: 62.1 },
  { us: '11', uk: 'V½', eu: '65', india: '25', diameterMm: 20.6, circumferenceMm: 64.6 },
  { us: '12', uk: 'X½', eu: '67', india: '27', diameterMm: 21.4, circumferenceMm: 67.2 },
  { us: '13', uk: 'Z', eu: '70', india: '28', diameterMm: 22.2, circumferenceMm: 69.7 },
];
