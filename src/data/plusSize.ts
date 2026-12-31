import type { CategoryDataset, FitStatus, SizeRow } from './types';

/**
 * Women's Plus Size base rows (US 0X–6X / 12W–34W, UK 14–36, EU 42–64, AU 14–36,
 * IT 46–68, FR 44–66, JP 15–31 / 3L–8L, India XXL–7XL + Kurta/Suit bust sizes, Torrid 00–6).
 */
const WOMEN_PLUS_BASE_ROWS: SizeRow[] = [
  {
    id: 'wp-12w',
    measureCm: 102,
    measureNote: 'Bust 102 cm (40") · Waist 84 cm (33") · Hip 109 cm (43")',
    values: {
      us: '12W / 0X',
      torrid: '00 (M/L)',
      uk: '14–16',
      eu: '42–44',
      au: '14–16',
      it: '46–48',
      fr: '44–46',
      jp: '15 (2L)',
      india: 'XL / 40"',
      intl: '0X',
      cm: '102 cm',
      in_meas: '40.0"',
    },
  },
  {
    id: 'wp-14w',
    measureCm: 107,
    measureNote: 'Bust 107 cm (42") · Waist 89 cm (35") · Hip 114 cm (45")',
    values: {
      us: '14W / 0X',
      torrid: '0 (L)',
      uk: '16–18',
      eu: '44–46',
      au: '16–18',
      it: '48–50',
      fr: '46–48',
      jp: '17 (3L)',
      india: 'XXL / 42"',
      intl: '0X / 1X',
      cm: '107 cm',
      in_meas: '42.0"',
    },
  },
  {
    id: 'wp-16w',
    measureCm: 112,
    measureNote: 'Bust 112 cm (44") · Waist 94 cm (37") · Hip 119 cm (47")',
    values: {
      us: '16W / 1X',
      torrid: '1 (XL)',
      uk: '18–20',
      eu: '46–48',
      au: '18–20',
      it: '50–52',
      fr: '48–50',
      jp: '19 (4L)',
      india: 'XXL / 44"',
      intl: '1X',
      cm: '112 cm',
      in_meas: '44.0"',
    },
  },
  {
    id: 'wp-18w',
    measureCm: 117,
    measureNote: 'Bust 117 cm (46") · Waist 99 cm (39") · Hip 124 cm (49")',
    values: {
      us: '18W / 1X',
      torrid: '2 (2X)',
      uk: '20–22',
      eu: '48–50',
      au: '20–22',
      it: '52–54',
      fr: '50–52',
      jp: '21 (4L)',
      india: '3XL / 46"',
      intl: '1X / 2X',
      cm: '117 cm',
      in_meas: '46.0"',
    },
  },
  {
    id: 'wp-20w',
    measureCm: 122,
    measureNote: 'Bust 122 cm (48") · Waist 104 cm (41") · Hip 130 cm (51")',
    values: {
      us: '20W / 2X',
      torrid: '2 (2X)',
      uk: '22–24',
      eu: '50–52',
      au: '22–24',
      it: '54–56',
      fr: '52–54',
      jp: '23 (5L)',
      india: '4XL / 48"',
      intl: '2X',
      cm: '122 cm',
      in_meas: '48.0"',
    },
  },
  {
    id: 'wp-22w',
    measureCm: 127,
    measureNote: 'Bust 127 cm (50") · Waist 109 cm (43") · Hip 135 cm (53")',
    values: {
      us: '22W / 2X',
      torrid: '3 (3X)',
      uk: '24–26',
      eu: '52–54',
      au: '24–26',
      it: '56–58',
      fr: '54–56',
      jp: '25 (5L)',
      india: '4XL / 50"',
      intl: '2X / 3X',
      cm: '127 cm',
      in_meas: '50.0"',
    },
  },
  {
    id: 'wp-24w',
    measureCm: 132,
    measureNote: 'Bust 132 cm (52") · Waist 114 cm (45") · Hip 140 cm (55")',
    values: {
      us: '24W / 3X',
      torrid: '3 (3X)',
      uk: '26–28',
      eu: '54–56',
      au: '26–28',
      it: '58–60',
      fr: '56–58',
      jp: '27 (6L)',
      india: '5XL / 52"',
      intl: '3X',
      cm: '132 cm',
      in_meas: '52.0"',
    },
  },
  {
    id: 'wp-26w',
    measureCm: 137,
    measureNote: 'Bust 137 cm (54") · Waist 119 cm (47") · Hip 145 cm (57")',
    values: {
      us: '26W / 3X',
      torrid: '4 (4X)',
      uk: '28–30',
      eu: '56–58',
      au: '28–30',
      it: '60–62',
      fr: '58–60',
      jp: '27 (6L)',
      india: '5XL / 54"',
      intl: '3X / 4X',
      cm: '137 cm',
      in_meas: '54.0"',
    },
  },
  {
    id: 'wp-28w',
    measureCm: 142,
    measureNote: 'Bust 142 cm (56") · Waist 124 cm (49") · Hip 150 cm (59")',
    values: {
      us: '28W / 4X',
      torrid: '5 (5X)',
      uk: '30–32',
      eu: '58–60',
      au: '30–32',
      it: '62–64',
      fr: '60–62',
      jp: '29 (7L)',
      india: '6XL / 56"',
      intl: '4X',
      cm: '142 cm',
      in_meas: '56.0"',
    },
  },
  {
    id: 'wp-30w',
    measureCm: 147,
    measureNote: 'Bust 147 cm (58") · Waist 130 cm (51") · Hip 155 cm (61")',
    values: {
      us: '30W / 5X',
      torrid: '6 (6X)',
      uk: '32–34',
      eu: '60–62',
      au: '32–34',
      it: '64–66',
      fr: '62–64',
      jp: '31 (8L)',
      india: '6XL / 58"',
      intl: '5X',
      cm: '147 cm',
      in_meas: '58.0"',
    },
  },
  {
    id: 'wp-32w',
    measureCm: 152,
    measureNote: 'Bust 152 cm (60") · Waist 135 cm (53") · Hip 160 cm (63")',
    values: {
      us: '32W / 5X',
      torrid: '6 (6X+)',
      uk: '34',
      eu: '62',
      au: '34',
      it: '66',
      fr: '64',
      jp: '31 (8L)',
      india: '7XL / 60"',
      intl: '5X / 6X',
      cm: '152 cm',
      in_meas: '60.0"',
    },
  },
  {
    id: 'wp-34w',
    measureCm: 157,
    measureNote: 'Bust 157 cm (62") · Waist 140 cm (55") · Hip 165 cm (65")',
    values: {
      us: '34W / 6X',
      torrid: '6+ (6X)',
      uk: '36',
      eu: '64',
      au: '36',
      it: '68',
      fr: '66',
      jp: '31+ (8L)',
      india: '7XL / 62"',
      intl: '6X',
      cm: '157 cm',
      in_meas: '62.0"',
    },
  },
];

const WOMEN_PLUS_JEANS_ROWS: SizeRow[] = [
  {
    id: 'wpj-14w',
    measureCm: 89,
    measureNote: 'Waist 89 cm (35") · Hip 114 cm (45") · Front Rise 11.5"',
    values: {
      us: '14W',
      torrid: '14 (0)',
      uk: '18',
      eu: '46',
      au: '18',
      it: '50',
      fr: '48',
      jp: '17 (3L)',
      india: '35" / XXL',
      intl: '0X',
      cm: '89 cm',
      in_meas: '35.0"',
    },
  },
  {
    id: 'wpj-16w',
    measureCm: 94,
    measureNote: 'Waist 94 cm (37") · Hip 119 cm (47") · Front Rise 12.0"',
    values: {
      us: '16W',
      torrid: '16 (1)',
      uk: '20',
      eu: '48',
      au: '20',
      it: '52',
      fr: '50',
      jp: '19 (4L)',
      india: '37" / XXL',
      intl: '1X',
      cm: '94 cm',
      in_meas: '37.0"',
    },
  },
  {
    id: 'wpj-18w',
    measureCm: 99,
    measureNote: 'Waist 99 cm (39") · Hip 124 cm (49") · Front Rise 12.5"',
    values: {
      us: '18W',
      torrid: '18 (2)',
      uk: '22',
      eu: '50',
      au: '22',
      it: '54',
      fr: '52',
      jp: '21 (4L)',
      india: '39" / 3XL',
      intl: '1X / 2X',
      cm: '99 cm',
      in_meas: '39.0"',
    },
  },
  {
    id: 'wpj-20w',
    measureCm: 104,
    measureNote: 'Waist 104 cm (41") · Hip 130 cm (51") · Front Rise 12.75"',
    values: {
      us: '20W',
      torrid: '20 (2)',
      uk: '24',
      eu: '52',
      au: '24',
      it: '56',
      fr: '54',
      jp: '23 (5L)',
      india: '41" / 4XL',
      intl: '2X',
      cm: '104 cm',
      in_meas: '41.0"',
    },
  },
  {
    id: 'wpj-22w',
    measureCm: 109,
    measureNote: 'Waist 109 cm (43") · Hip 135 cm (53") · Front Rise 13.0"',
    values: {
      us: '22W',
      torrid: '22 (3)',
      uk: '26',
      eu: '54',
      au: '26',
      it: '58',
      fr: '56',
      jp: '25 (5L)',
      india: '43" / 4XL',
      intl: '2X / 3X',
      cm: '109 cm',
      in_meas: '43.0"',
    },
  },
  {
    id: 'wpj-24w',
    measureCm: 114,
    measureNote: 'Waist 114 cm (45") · Hip 140 cm (55") · Front Rise 13.25"',
    values: {
      us: '24W',
      torrid: '24 (3)',
      uk: '28',
      eu: '56',
      au: '28',
      it: '60',
      fr: '58',
      jp: '27 (6L)',
      india: '45" / 5XL',
      intl: '3X',
      cm: '114 cm',
      in_meas: '45.0"',
    },
  },
  {
    id: 'wpj-26w',
    measureCm: 119,
    measureNote: 'Waist 119 cm (47") · Hip 145 cm (57") · Front Rise 13.5"',
    values: {
      us: '26W',
      torrid: '26 (4)',
      uk: '30',
      eu: '58',
      au: '30',
      it: '62',
      fr: '60',
      jp: '27 (6L)',
      india: '47" / 5XL',
      intl: '3X / 4X',
      cm: '119 cm',
      in_meas: '47.0"',
    },
  },
  {
    id: 'wpj-28w',
    measureCm: 124,
    measureNote: 'Waist 124 cm (49") · Hip 150 cm (59") · Front Rise 14.0"',
    values: {
      us: '28W',
      torrid: '28 (5)',
      uk: '32',
      eu: '60',
      au: '32',
      it: '64',
      fr: '62',
      jp: '29 (7L)',
      india: '49" / 6XL',
      intl: '4X',
      cm: '124 cm',
      in_meas: '49.0"',
    },
  },
  {
    id: 'wpj-30w',
    measureCm: 130,
    measureNote: 'Waist 130 cm (51") · Hip 155 cm (61") · Front Rise 14.25"',
    values: {
      us: '30W',
      torrid: '30 (6)',
      uk: '34',
      eu: '62',
      au: '34',
      it: '66',
      fr: '64',
      jp: '31 (8L)',
      india: '51" / 6XL',
      intl: '5X',
      cm: '130 cm',
      in_meas: '51.0"',
    },
  },
  {
    id: 'wpj-32w',
    measureCm: 135,
    measureNote: 'Waist 135 cm (53") · Hip 160 cm (63") · Front Rise 14.5"',
    values: {
      us: '32W',
      torrid: '30+ (6)',
      uk: '36',
      eu: '64',
      au: '36',
      it: '68',
      fr: '66',
      jp: '31+ (8L)',
      india: '53" / 7XL',
      intl: '6X',
      cm: '135 cm',
      in_meas: '53.0"',
    },
  },
];

const PLUS_BRA_ROWS: SizeRow[] = [
  { id: 'pb-38d', measureCm: 97, measureNote: 'Underbust 83–87 cm (33–34") · Cups D–K available', values: { us: '38D–K', uk: '38D–H', eu: '85D–K', fr: '100D–K', au: '16D–H', india: '38D–K', cm: '85 cm band', in_meas: '33.5"' } },
  { id: 'pb-40dd', measureCm: 102, measureNote: 'Underbust 88–92 cm (35–36") · Cups D–K available', values: { us: '40DD–K', uk: '40DD–HH', eu: '90E–K', fr: '105E–K', au: '18DD–HH', india: '40DD–K', cm: '90 cm band', in_meas: '35.5"' } },
  { id: 'pb-42ddd', measureCm: 107, measureNote: 'Underbust 93–97 cm (37–38") · Cups D–K available', values: { us: '42DDD–K', uk: '42E–J', eu: '95F–K', fr: '110F–K', au: '20E–J', india: '42F–K', cm: '95 cm band', in_meas: '37.5"' } },
  { id: 'pb-44g', measureCm: 112, measureNote: 'Underbust 98–102 cm (39–40") · Cups D–K available', values: { us: '44G–K', uk: '44F–JJ', eu: '100G–K', fr: '115G–K', au: '22F–JJ', india: '44G–K', cm: '100 cm band', in_meas: '39.5"' } },
  { id: 'pb-46h', measureCm: 117, measureNote: 'Underbust 103–107 cm (41–42") · Cups D–K available', values: { us: '46H–K', uk: '46FF–K', eu: '105H–K', fr: '120H–K', au: '24FF–K', india: '46H–K', cm: '105 cm band', in_meas: '41.5"' } },
  { id: 'pb-48i', measureCm: 122, measureNote: 'Underbust 108–112 cm (43–44") · Cups D–K available', values: { us: '48D–K', uk: '48D–H', eu: '110D–K', fr: '125D–K', au: '26D–H', india: '48D–K', cm: '110 cm band', in_meas: '43.5"' } },
  { id: 'pb-50j', measureCm: 127, measureNote: 'Underbust 113–117 cm (45–46") · Cups D–K available', values: { us: '50D–K', uk: '50D–H', eu: '115D–K', fr: '130D–K', au: '28D–H', india: '50D–K', cm: '115 cm band', in_meas: '45.5"' } },
  { id: 'pb-52k', measureCm: 132, measureNote: 'Underbust 118–122 cm (47–48") · Cups D–K available', values: { us: '52D–K', uk: '52D–H', eu: '120D–K', fr: '135D–K', au: '30D–H', india: '52D–K', cm: '120 cm band', in_meas: '47.5"' } },
  { id: 'pb-54k', measureCm: 137, measureNote: 'Underbust 123–127 cm (49–50") · Cups D–K available', values: { us: '54D–K', uk: '54D–H', eu: '125D–K', fr: '140D–K', au: '32D–H', india: '54D–K', cm: '125 cm band', in_meas: '49.5"' } },
];

const WIDE_SHOE_ROWS: SizeRow[] = [
  { id: 'ws-6w', measureCm: 23.0, measureNote: 'Wide (D/2E): 9.4 cm · Extra Wide (2E/4E): 10.0 cm', values: { us: 'W6 / M4.5 (2E)', uk: '4 (EE)', eu: '36.5', jp: '23.0', india: '4', cm: '23.0 cm', in_meas: '9.06"' } },
  { id: 'ws-7w', measureCm: 24.0, measureNote: 'Wide (D/2E): 9.6 cm · Extra Wide (2E/4E): 10.3 cm', values: { us: 'W7 / M5.5 (2E)', uk: '5 (EE)', eu: '38', jp: '24.0', india: '5', cm: '24.0 cm', in_meas: '9.45"' } },
  { id: 'ws-8w', measureCm: 25.0, measureNote: 'Wide (D/2E): 9.9 cm · Extra Wide (2E/4E): 10.6 cm', values: { us: 'W8 / M6.5 (2E)', uk: '6 (EE)', eu: '39', jp: '25.0', india: '6', cm: '25.0 cm', in_meas: '9.84"' } },
  { id: 'ws-9w', measureCm: 26.0, measureNote: 'Wide (D/2E): 10.2 cm · Extra Wide (2E/4E): 10.9 cm', values: { us: 'W9 / M7.5 (2E)', uk: '7 (EE)', eu: '40.5', jp: '26.0', india: '7', cm: '26.0 cm', in_meas: '10.24"' } },
  { id: 'ws-10w', measureCm: 27.0, measureNote: 'Wide (2E): 10.5 cm · 4E: 11.2 cm · 6E: 11.8 cm', values: { us: 'W10 / M8.5 (2E)', uk: '8 (EE)', eu: '42', jp: '27.0', india: '8', cm: '27.0 cm', in_meas: '10.63"' } },
  { id: 'ws-11w', measureCm: 28.0, measureNote: 'Wide (2E): 10.8 cm · 4E: 11.5 cm · 6E: 12.1 cm', values: { us: 'W11 / M9.5 (4E)', uk: '9 (EEE)', eu: '43', jp: '28.0', india: '9', cm: '28.0 cm', in_meas: '11.02"' } },
  { id: 'ws-12w', measureCm: 29.0, measureNote: 'Wide (2E): 11.1 cm · 4E: 11.8 cm · 6E: 12.4 cm', values: { us: 'M10.5 (4E)', uk: '9.5 (EEE)', eu: '44.5', jp: '28.5', india: '10', cm: '29.0 cm', in_meas: '11.42"' } },
  { id: 'ws-13w', measureCm: 30.0, measureNote: 'Wide (2E): 11.4 cm · 4E: 12.1 cm · 6E: 12.7 cm', values: { us: 'M12 (4E)', uk: '11 (EEE)', eu: '46', jp: '30.0', india: '11', cm: '30.0 cm', in_meas: '11.81"' } },
  { id: 'ws-14w', measureCm: 31.0, measureNote: 'Wide (2E): 11.7 cm · 4E: 12.4 cm · 6E: 13.0 cm', values: { us: 'M13 (6E)', uk: '12 (6E)', eu: '47.5', jp: '31.0', india: '12', cm: '31.0 cm', in_meas: '12.20"' } },
  { id: 'ws-15w', measureCm: 32.0, measureNote: 'Wide (2E): 12.0 cm · 4E: 12.7 cm · 6E: 13.3 cm', values: { us: 'M14 (6E)', uk: '13 (6E)', eu: '48.5', jp: '32.0', india: '13', cm: '32.0 cm', in_meas: '12.60"' } },
];

const WIDE_CALF_ROWS: SizeRow[] = [
  { id: 'wc-34', measureCm: 34, measureNote: 'Standard Calf fit — slim-to-average boot shaft', values: { us: 'Standard (13.4")', uk: 'Regular', eu: '34 cm', intl: 'Standard', cm: '34 cm', in_meas: '13.4"' } },
  { id: 'wc-36', measureCm: 36, measureNote: 'Standard Calf fit — regular retail tall boots', values: { us: 'Standard (14.2")', uk: 'Regular', eu: '36 cm', intl: 'Standard', cm: '36 cm', in_meas: '14.2"' } },
  { id: 'wc-38', measureCm: 38, measureNote: 'Upper Standard / Narrow Wide-Calf threshold', values: { us: 'Std / Wide (15.0")', uk: 'Regular+', eu: '38 cm', intl: 'Standard+', cm: '38 cm', in_meas: '15.0"' } },
  { id: 'wc-40', measureCm: 40, measureNote: 'Wide Calf fit — fits over jeans comfortably', values: { us: 'Wide Calf (15.7")', uk: 'Wide Fit', eu: '40 cm', intl: 'Wide Calf', cm: '40 cm', in_meas: '15.7"' } },
  { id: 'wc-42', measureCm: 42, measureNote: 'Wide Calf fit — Torrid / DuoBoots Wide standard', values: { us: 'Wide Calf (16.5")', uk: 'Wide Fit', eu: '42 cm', intl: 'Wide Calf', cm: '42 cm', in_meas: '16.5"' } },
  { id: 'wc-44', measureCm: 44, measureNote: 'Extra Wide Calf — elastic gusset recommended', values: { us: 'Extra Wide (17.3")', uk: 'Curvy / XW', eu: '44 cm', intl: 'Extra Wide', cm: '44 cm', in_meas: '17.3"' } },
  { id: 'wc-46', measureCm: 46, measureNote: 'Extra Wide Calf — full-length back zip preferred', values: { us: 'Extra Wide (18.1")', uk: 'XW Fit', eu: '46 cm', intl: 'Extra Wide', cm: '46 cm', in_meas: '18.1"' } },
  { id: 'wc-48', measureCm: 48, measureNote: 'Super Wide / XX-Wide Calf — stretch neoprene panel', values: { us: 'XX-Wide (18.9")', uk: 'XXW Fit', eu: '48 cm', intl: 'XX-Wide', cm: '48 cm', in_meas: '18.9"' } },
  { id: 'wc-50', measureCm: 50, measureNote: 'Super Wide Calf — specialized wide-shaft brands', values: { us: 'XX-Wide (19.7")', uk: 'XXW Fit', eu: '50 cm', intl: 'XX-Wide', cm: '50 cm', in_meas: '19.7"' } },
];

export const plusSizeDataset: CategoryDataset = {
  category: 'plus-size',
  label: 'Plus Size',
  shortLabel: 'Plus Size',
  subCategories: [
    {
      id: 'women-dresses',
      label: 'Dresses',
      measureLabel: 'Bust Circumference',
      measureUnit: 'cm',
      rulerMinCm: 102,
      rulerMaxCm: 157,
      rulerStepCm: 1,
      regions: ['us', 'torrid', 'uk', 'eu', 'au', 'it', 'fr', 'jp', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'uk',
      rows: WOMEN_PLUS_BASE_ROWS,
    },
    {
      id: 'women-tops',
      label: 'Tops & Blouses',
      measureLabel: 'Bust Circumference',
      measureUnit: 'cm',
      rulerMinCm: 102,
      rulerMaxCm: 157,
      rulerStepCm: 1,
      regions: ['us', 'torrid', 'uk', 'eu', 'au', 'it', 'fr', 'jp', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: WOMEN_PLUS_BASE_ROWS,
    },
    {
      id: 'women-jeans',
      label: 'Jeans & Trousers',
      measureLabel: 'Natural Waist',
      measureUnit: 'cm',
      rulerMinCm: 89,
      rulerMaxCm: 135,
      rulerStepCm: 1,
      regions: ['us', 'torrid', 'uk', 'eu', 'au', 'it', 'fr', 'jp', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'uk',
      rows: WOMEN_PLUS_JEANS_ROWS,
    },
    {
      id: 'women-outerwear',
      label: 'Outerwear',
      measureLabel: 'Bust (Layering)',
      measureUnit: 'cm',
      rulerMinCm: 102,
      rulerMaxCm: 157,
      rulerStepCm: 1,
      regions: ['us', 'torrid', 'uk', 'eu', 'au', 'it', 'fr', 'jp', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: WOMEN_PLUS_BASE_ROWS,
    },
    {
      id: 'women-activewear',
      label: 'Activewear',
      measureLabel: 'Bust / Torso',
      measureUnit: 'cm',
      rulerMinCm: 102,
      rulerMaxCm: 157,
      rulerStepCm: 1,
      regions: ['us', 'torrid', 'uk', 'eu', 'au', 'it', 'fr', 'jp', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'uk',
      rows: WOMEN_PLUS_BASE_ROWS,
    },
    {
      id: 'plus-bra',
      label: 'Plus Bra (38–54)',
      measureLabel: 'Full Bust Anchor',
      measureUnit: 'cm',
      rulerMinCm: 97,
      rulerMaxCm: 137,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'fr', 'au', 'india', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: PLUS_BRA_ROWS,
    },
    {
      id: 'wide-shoe',
      label: 'Wide-Fit Shoes',
      measureLabel: 'Foot Length',
      measureUnit: 'cm',
      rulerMinCm: 23,
      rulerMaxCm: 32,
      rulerStepCm: 0.5,
      regions: ['us', 'uk', 'eu', 'jp', 'india', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'uk',
      rows: WIDE_SHOE_ROWS,
    },
    {
      id: 'wide-calf',
      label: 'Wide-Calf Boots',
      measureLabel: 'Calf Circumference',
      measureUnit: 'cm',
      rulerMinCm: 34,
      rulerMaxCm: 50,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'cm',
      defaultTo: 'us',
      rows: WIDE_CALF_ROWS,
    },
  ],
};

/**
 * Men's Big & Tall dataset:
 * Big sizes (1XL–6XL, 2XB–6XB), Tall sizes (LT–4XLT), Suit Jackets (46–64 US/UK, 56–74 EU), Jeans Waist (38–60")
 */
const BIG_SHIRTS_ROWS: SizeRow[] = [
  { id: 'bt-1xl', measureCm: 119, measureNote: 'Neck 17.5" · Chest 46–48" · Waist 40–42"', values: { us: '1XL / 1XB', uk: '1XL', eu: '56–58', au: '1XL', jp: '3L', india: 'XXL / 46"', intl: '1XL', cm: '119 cm', in_meas: '47.0"' } },
  { id: 'bt-2xl', measureCm: 127, measureNote: 'Neck 18.5" · Chest 50–52" · Waist 44–46"', values: { us: '2XL / 2XB', uk: '2XL', eu: '60–62', au: '2XL', jp: '4L', india: '3XL / 50"', intl: '2XL', cm: '127 cm', in_meas: '50.0"' } },
  { id: 'bt-3xl', measureCm: 137, measureNote: 'Neck 19.5" · Chest 54–56" · Waist 48–50"', values: { us: '3XL / 3XB', uk: '3XL', eu: '64–66', au: '3XL', jp: '5L', india: '4XL / 54"', intl: '3XL', cm: '137 cm', in_meas: '54.0"' } },
  { id: 'bt-4xl', measureCm: 147, measureNote: 'Neck 20.5" · Chest 58–60" · Waist 52–54"', values: { us: '4XL / 4XB', uk: '4XL', eu: '68–70', au: '4XL', jp: '6L', india: '5XL / 58"', intl: '4XL', cm: '147 cm', in_meas: '58.0"' } },
  { id: 'bt-5xl', measureCm: 157, measureNote: 'Neck 21.5" · Chest 62–64" · Waist 56–58"', values: { us: '5XL / 5XB', uk: '5XL', eu: '72–74', au: '5XL', jp: '7L', india: '6XL / 62"', intl: '5XL', cm: '157 cm', in_meas: '62.0"' } },
  { id: 'bt-6xl', measureCm: 168, measureNote: 'Neck 22.5" · Chest 66–68" · Waist 60–62"', values: { us: '6XL / 6XB', uk: '6XL', eu: '76–78', au: '6XL', jp: '8L', india: '7XL / 66"', intl: '6XL', cm: '168 cm', in_meas: '66.0"' } },
];

const TALL_SHIRTS_ROWS: SizeRow[] = [
  { id: 'tt-lt', measureCm: 109, measureNote: 'Height 6\'2"–6\'5" · +2" body length · +1.5" sleeve', values: { us: 'LT', uk: 'L Tall', eu: '52–54L', au: 'LT', india: 'L Tall', intl: 'LT', cm: '109 cm', in_meas: '43.0"' } },
  { id: 'tt-xlt', measureCm: 117, measureNote: 'Height 6\'2"–6\'6" · +2" body length · +1.5" sleeve', values: { us: 'XLT', uk: 'XL Tall', eu: '56L', au: 'XLT', india: 'XL Tall', intl: 'XLT', cm: '117 cm', in_meas: '46.0"' } },
  { id: 'tt-2xlt', measureCm: 127, measureNote: 'Height 6\'2"–6\'7" · Neck 18.5" · Waist 44–46"', values: { us: '2XLT', uk: '2XL Tall', eu: '60L', au: '2XLT', india: '2XL Tall', intl: '2XLT', cm: '127 cm', in_meas: '50.0"' } },
  { id: 'tt-3xlt', measureCm: 137, measureNote: 'Height 6\'3"–6\'8" · Neck 19.5" · Waist 48–50"', values: { us: '3XLT', uk: '3XL Tall', eu: '64L', au: '3XLT', india: '3XL Tall', intl: '3XLT', cm: '137 cm', in_meas: '54.0"' } },
  { id: 'tt-4xlt', measureCm: 147, measureNote: 'Height 6\'3"–6\'9" · Neck 20.5" · Waist 52–54"', values: { us: '4XLT', uk: '4XL Tall', eu: '68L', au: '4XLT', india: '4XL Tall', intl: '4XLT', cm: '147 cm', in_meas: '58.0"' } },
];

const SUIT_JACKET_ROWS: SizeRow[] = [
  { id: 'sj-46', measureCm: 117, measureNote: 'Big & Tall chest 46" · Approx 1XL / XLT', values: { us: '46', uk: '46', eu: '56', it: '56', fr: '56', intl: '1XL', cm: '117 cm', in_meas: '46.0"' } },
  { id: 'sj-48', measureCm: 122, measureNote: 'Big & Tall chest 48" · Approx 2XL / 2XLT', values: { us: '48', uk: '48', eu: '58', it: '58', fr: '58', intl: '2XL', cm: '122 cm', in_meas: '48.0"' } },
  { id: 'sj-50', measureCm: 127, measureNote: 'Big & Tall chest 50" · Approx 2XB', values: { us: '50', uk: '50', eu: '60', it: '60', fr: '60', intl: '2XB', cm: '127 cm', in_meas: '50.0"' } },
  { id: 'sj-52', measureCm: 132, measureNote: 'Big & Tall chest 52" · Approx 3XL / 3XB', values: { us: '52', uk: '52', eu: '62', it: '62', fr: '62', intl: '3XL', cm: '132 cm', in_meas: '52.0"' } },
  { id: 'sj-54', measureCm: 137, measureNote: 'Big & Tall chest 54" · Approx 3XB / 3XLT', values: { us: '54', uk: '54', eu: '64', it: '64', fr: '64', intl: '3XB', cm: '137 cm', in_meas: '54.0"' } },
  { id: 'sj-56', measureCm: 142, measureNote: 'Big & Tall chest 56" · Approx 4XL / 4XB', values: { us: '56', uk: '56', eu: '66', it: '66', fr: '66', intl: '4XL', cm: '142 cm', in_meas: '56.0"' } },
  { id: 'sj-58', measureCm: 147, measureNote: 'Big & Tall chest 58" · Approx 4XB / 4XLT', values: { us: '58', uk: '58', eu: '68', it: '68', fr: '68', intl: '4XB', cm: '147 cm', in_meas: '58.0"' } },
  { id: 'sj-60', measureCm: 152, measureNote: 'Big & Tall chest 60" · Approx 5XL / 5XB', values: { us: '60', uk: '60', eu: '70', it: '70', fr: '70', intl: '5XL', cm: '152 cm', in_meas: '60.0"' } },
  { id: 'sj-62', measureCm: 157, measureNote: 'Big & Tall chest 62" · Approx 5XB / 6XL', values: { us: '62', uk: '62', eu: '72', it: '72', fr: '72', intl: '5XB', cm: '157 cm', in_meas: '62.0"' } },
  { id: 'sj-64', measureCm: 163, measureNote: 'Big & Tall chest 64" · Approx 6XL / 6XB', values: { us: '64', uk: '64', eu: '74', it: '74', fr: '74', intl: '6XL', cm: '163 cm', in_meas: '64.0"' } },
];

const BIG_JEANS_ROWS: SizeRow[] = [
  { id: 'bj-38', measureCm: 97, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '38W', uk: '38"', eu: '54', india: '38"', intl: '1XL', cm: '97 cm', in_meas: '38.0"' } },
  { id: 'bj-40', measureCm: 102, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '40W', uk: '40"', eu: '56', india: '40"', intl: '1XB', cm: '102 cm', in_meas: '40.0"' } },
  { id: 'bj-42', measureCm: 107, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '42W', uk: '42"', eu: '58', india: '42"', intl: '2XL', cm: '107 cm', in_meas: '42.0"' } },
  { id: 'bj-44', measureCm: 112, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '44W', uk: '44"', eu: '60', india: '44"', intl: '2XB', cm: '112 cm', in_meas: '44.0"' } },
  { id: 'bj-46', measureCm: 117, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '46W', uk: '46"', eu: '62', india: '46"', intl: '3XL', cm: '117 cm', in_meas: '46.0"' } },
  { id: 'bj-48', measureCm: 122, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '48W', uk: '48"', eu: '64', india: '48"', intl: '3XB', cm: '122 cm', in_meas: '48.0"' } },
  { id: 'bj-50', measureCm: 127, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '50W', uk: '50"', eu: '66', india: '50"', intl: '4XL', cm: '127 cm', in_meas: '50.0"' } },
  { id: 'bj-52', measureCm: 132, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '52W', uk: '52"', eu: '68', india: '52"', intl: '4XB', cm: '132 cm', in_meas: '52.0"' } },
  { id: 'bj-54', measureCm: 137, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '54W', uk: '54"', eu: '70', india: '54"', intl: '5XL', cm: '137 cm', in_meas: '54.0"' } },
  { id: 'bj-56', measureCm: 142, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '56W', uk: '56"', eu: '72', india: '56"', intl: '5XB', cm: '142 cm', in_meas: '56.0"' } },
  { id: 'bj-58', measureCm: 147, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '58W', uk: '58"', eu: '74', india: '58"', intl: '6XL', cm: '147 cm', in_meas: '58.0"' } },
  { id: 'bj-60', measureCm: 152, measureNote: 'Inseam options: 30", 32", 34", 36" Tall', values: { us: '60W', uk: '60"', eu: '76', india: '60"', intl: '6XB', cm: '152 cm', in_meas: '60.0"' } },
];

export const bigTallDataset: CategoryDataset = {
  category: 'big-tall',
  label: 'Big & Tall',
  shortLabel: 'Big & Tall',
  subCategories: [
    {
      id: 'big-shirts',
      label: 'Big (1XL–6XL)',
      measureLabel: 'Chest Circumference',
      measureUnit: 'cm',
      rulerMinCm: 119,
      rulerMaxCm: 168,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'au', 'jp', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: BIG_SHIRTS_ROWS,
    },
    {
      id: 'tall-shirts',
      label: 'Tall (LT–4XLT)',
      measureLabel: 'Chest Circumference',
      measureUnit: 'cm',
      rulerMinCm: 109,
      rulerMaxCm: 147,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'au', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: TALL_SHIRTS_ROWS,
    },
    {
      id: 'suit-jackets',
      label: 'Suit Jackets (46–64)',
      measureLabel: 'Chest Measure',
      measureUnit: 'cm',
      rulerMinCm: 117,
      rulerMaxCm: 163,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'it', 'fr', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: SUIT_JACKET_ROWS,
    },
    {
      id: 'big-jeans',
      label: 'Jeans Waist (38–60")',
      measureLabel: 'Waist Circumference',
      measureUnit: 'cm',
      rulerMinCm: 97,
      rulerMaxCm: 152,
      rulerStepCm: 1,
      regions: ['us', 'uk', 'eu', 'india', 'intl', 'cm', 'in_meas'],
      defaultFrom: 'us',
      defaultTo: 'eu',
      rows: BIG_JEANS_ROWS,
    },
  ],
};

/**
 * Extended Plus-Size Bra Band & Cup Matrix (US/UK 38–54, EU 85–125, FR 100–140, AU 16–32, IN 38–54, Cups D–K)
 */
export interface PlusBraBand {
  usUk: number;
  eu: number;
  fr: number;
  au: number;
  india: number;
  underbustCm: string;
}

export const PLUS_BRA_BANDS: PlusBraBand[] = [
  { usUk: 38, eu: 85, fr: 100, au: 16, india: 38, underbustCm: '83–87 cm' },
  { usUk: 40, eu: 90, fr: 105, au: 18, india: 40, underbustCm: '88–92 cm' },
  { usUk: 42, eu: 95, fr: 110, au: 20, india: 42, underbustCm: '93–97 cm' },
  { usUk: 44, eu: 100, fr: 115, au: 22, india: 44, underbustCm: '98–102 cm' },
  { usUk: 46, eu: 105, fr: 120, au: 24, india: 46, underbustCm: '103–107 cm' },
  { usUk: 48, eu: 110, fr: 125, au: 26, india: 48, underbustCm: '108–112 cm' },
  { usUk: 50, eu: 115, fr: 130, au: 28, india: 50, underbustCm: '113–117 cm' },
  { usUk: 52, eu: 120, fr: 135, au: 30, india: 52, underbustCm: '118–122 cm' },
  { usUk: 54, eu: 125, fr: 140, au: 32, india: 54, underbustCm: '123–127 cm' },
];

export interface PlusBraCup {
  us: string;
  uk: string;
  eu: string;
  fr: string;
  au: string;
  bustDiffIn: string;
}

export const PLUS_BRA_CUPS: PlusBraCup[] = [
  { us: 'D', uk: 'D', eu: 'D', fr: 'D', au: 'D', bustDiffIn: '4"' },
  { us: 'DD (E)', uk: 'DD', eu: 'E', fr: 'E', au: 'DD', bustDiffIn: '5"' },
  { us: 'DDD (F)', uk: 'E', eu: 'F', fr: 'F', au: 'E', bustDiffIn: '6"' },
  { us: 'G', uk: 'F', eu: 'G', fr: 'G', au: 'F', bustDiffIn: '7"' },
  { us: 'H', uk: 'FF', eu: 'H', fr: 'H', au: 'FF', bustDiffIn: '8"' },
  { us: 'I', uk: 'G', eu: 'I', fr: 'I', au: 'G', bustDiffIn: '9"' },
  { us: 'J', uk: 'GG', eu: 'J', fr: 'J', au: 'GG', bustDiffIn: '10"' },
  { us: 'K', uk: 'H', eu: 'K', fr: 'K', au: 'H', bustDiffIn: '11"' },
];

export function getPlusBraSisterSizes(bandIdx: number, cupIdx: number) {
  const smallerBand =
    bandIdx > 0 && cupIdx < PLUS_BRA_CUPS.length - 1
      ? `${PLUS_BRA_BANDS[bandIdx - 1].usUk}${PLUS_BRA_CUPS[cupIdx + 1].us.split(' ')[0]}`
      : undefined;
  const largerBand =
    bandIdx < PLUS_BRA_BANDS.length - 1 && cupIdx > 0
      ? `${PLUS_BRA_BANDS[bandIdx + 1].usUk}${PLUS_BRA_CUPS[cupIdx - 1].us.split(' ')[0]}`
      : undefined;
  return { smallerBand, largerBand };
}

/**
 * Wide-Fit Footwear Width Tiers & Boot Calf Circumference Tiers
 */
export interface ShoeWidthTier {
  id: string;
  label: string;
  code: string;
  womenOffsetCm: number;
  menOffsetCm: number;
  tip: string;
}

export const SHOE_WIDTH_TIERS: ShoeWidthTier[] = [
  { id: 'narrow', label: 'Narrow', code: '2A / B', womenOffsetCm: -0.6, menOffsetCm: -0.7, tip: 'Slim heel and forefoot; lace snug or choose slim lasts.' },
  { id: 'standard', label: 'Standard / Medium', code: 'B / D', womenOffsetCm: 0, menOffsetCm: 0, tip: 'Default retail width for most sneakers and dress shoes.' },
  { id: 'wide', label: 'Wide', code: 'D / 2E', womenOffsetCm: 0.6, menOffsetCm: 0.6, tip: 'Extra forefoot volume; prevents pinky-toe pinching.' },
  { id: 'extra-wide', label: 'Extra Wide', code: '2E / 4E', womenOffsetCm: 1.2, menOffsetCm: 1.2, tip: 'Accommodates bunions, swelling, or orthotic inserts.' },
  { id: 'xx-wide', label: 'XX-Wide', code: '6E', womenOffsetCm: 1.8, menOffsetCm: 1.8, tip: 'Maximum toe-box depth; New Balance, Brooks, & Orthofeet.' },
];

export interface CalfTier {
  id: string;
  label: string;
  minCm: number;
  maxCm: number;
  rangeIn: string;
  note: string;
}

export const CALF_TIERS: CalfTier[] = [
  { id: 'standard', label: 'Standard Calf', minCm: 34, maxCm: 38, rangeIn: '13.4"–15.0"', note: 'Fits classic retail tall boots and riding boots.' },
  { id: 'wide', label: 'Wide Calf', minCm: 39, maxCm: 43, rangeIn: '15.4"–16.9"', note: 'Look for Wide Calf (WC) shafts with stretch panels.' },
  { id: 'extra-wide', label: 'Extra Wide Calf', minCm: 44, maxCm: 50, rangeIn: '17.3"–19.7"+', note: 'Choose Extra Wide / XX-Wide shafts with full-length zippers.' },
];

export function getCalfTier(cm: number): CalfTier {
  if (cm <= 38) return CALF_TIERS[0];
  if (cm <= 43) return CALF_TIERS[1];
  return CALF_TIERS[2];
}

/**
 * Torrid Instant Lookup Matrix (00–6 -> US 10–30, UK, EU, AU, India, Bust/Waist/Hip cm & inches)
 */
export interface TorridSizeRow {
  torrid: string;
  letter: string;
  us: string;
  uk: string;
  eu: string;
  au: string;
  india: string;
  bustCm: number;
  waistCm: number;
  hipCm: number;
}

export const TORRID_MATCH_ROWS: TorridSizeRow[] = [
  { torrid: '00', letter: 'M / L', us: '10', uk: '14', eu: '42', au: '14', india: 'XL / 38–40"', bustCm: 99, waistCm: 81, hipCm: 109 },
  { torrid: '0', letter: 'L', us: '12', uk: '16', eu: '44', au: '16', india: 'XXL / 40–42"', bustCm: 104, waistCm: 86, hipCm: 114 },
  { torrid: '1', letter: '1X', us: '14–16', uk: '18–20', eu: '46–48', au: '18–20', india: 'XXL / 44"', bustCm: 112, waistCm: 94, hipCm: 122 },
  { torrid: '2', letter: '2X', us: '18–20', uk: '22–24', eu: '50–52', au: '22–24', india: '3XL–4XL / 48"', bustCm: 122, waistCm: 104, hipCm: 132 },
  { torrid: '3', letter: '3X', us: '22–24', uk: '26–28', eu: '54–56', au: '26–28', india: '4XL–5XL / 52"', bustCm: 132, waistCm: 114, hipCm: 142 },
  { torrid: '4', letter: '4X', us: '26', uk: '30', eu: '58', au: '30', india: '5XL / 54"', bustCm: 142, waistCm: 124, hipCm: 152 },
  { torrid: '5', letter: '5X', us: '28', uk: '32', eu: '60', au: '32', india: '6XL / 56"', bustCm: 152, waistCm: 135, hipCm: 163 },
  { torrid: '6', letter: '6X', us: '30', uk: '34', eu: '62', au: '34', india: '7XL / 58"', bustCm: 163, waistCm: 145, hipCm: 173 },
];

/**
 * 11 Plus-Size, Big & Tall, and Inclusive Fit Brand Profiles
 */
export interface PlusBrandProfile {
  id: string;
  name: string;
  range: string;
  category: 'Women Plus' | 'Men Big & Tall' | 'Inclusive Footwear' | 'Unisex Extended';
  fitStatus: FitStatus;
  fitBadge: string;
  fitNote: string;
  confidenceScore: number;
  conversionTip: string;
}

export const PLUS_SIZE_BRANDS: PlusBrandProfile[] = [
  {
    id: 'torrid',
    name: 'Torrid',
    range: '00–6 (US 10–30)',
    category: 'Women Plus',
    fitStatus: 'true',
    fitBadge: 'Numeric 00–6 Scale · True to Curves',
    fitNote: 'Uses its own 00–6 numeric system designed specifically for hourglass and pear silhouettes with generous bust and hip ease.',
    confidenceScore: 95,
    conversionTip: 'Torrid 2 = US 18–20 (UK 22–24, EU 50–52).',
  },
  {
    id: 'lane-bryant',
    name: 'Lane Bryant',
    range: 'US 12–40 (0X–5X)',
    category: 'Women Plus',
    fitStatus: 'large',
    fitBadge: 'Runs Slightly Generous (0.5 Size)',
    fitNote: 'Tailored around a curvier mid-waist and full bust block. Cacique extended bras span bands 38–54 and cups C–K.',
    confidenceScore: 93,
    conversionTip: 'Between sizes? Order the smaller size in stretch knits.',
  },
  {
    id: 'eloquii',
    name: 'Eloquii',
    range: 'US 14–32 (0X–5X)',
    category: 'Women Plus',
    fitStatus: 'true',
    fitBadge: 'True to Size · Tailored Fashion',
    fitNote: 'Structured woven dresses and blazers fit closer at the shoulder and waist than casual Torrid styles.',
    confidenceScore: 92,
    conversionTip: 'Offers dedicated Viola (pear) and Gena (apple) pant blocks.',
  },
  {
    id: 'asos-curve',
    name: 'ASOS Curve',
    range: 'UK 18–30 (US 14–26)',
    category: 'Women Plus',
    fitStatus: 'small',
    fitBadge: 'UK-Anchored · Watch US Shift',
    fitNote: 'Built on UK grading where UK 22 corresponds to US 18. Non-stretch woven mini dresses can run snug at the bust.',
    confidenceScore: 87,
    conversionTip: 'Subtract 4 from UK tag to find equivalent US numeric size.',
  },
  {
    id: 'shein-curve',
    name: 'Shein Curve',
    range: '0XL–5XL (US 12–28)',
    category: 'Women Plus',
    fitStatus: 'small',
    fitBadge: 'Runs Small by ~1 Size · Check CM',
    fitNote: 'Varies noticeably across third-party suppliers; always rely on flat garment bust and hip CM specs rather than tag labels.',
    confidenceScore: 76,
    conversionTip: 'Size up +1 full size for non-stretch blouses and denim.',
  },
  {
    id: 'old-navy-plus',
    name: 'Old Navy Plus',
    range: 'US 16–30 (1X–4X)',
    category: 'Women Plus',
    fitStatus: 'large',
    fitBadge: 'Relaxed Fit · Runs Generous',
    fitNote: 'Unified inclusive pricing and generous hip/thigh cut in jeans. Tall and Petite inseams are widely stocked.',
    confidenceScore: 91,
    conversionTip: 'Consider sizing down in loose swing dresses and fleece.',
  },
  {
    id: 'levis-plus-bt',
    name: "Levi's Plus / Big & Tall",
    range: '14W–32W · Men 38–60W',
    category: 'Unisex Extended',
    fitStatus: 'true',
    fitBadge: 'True to Tape Waist · Rigid Varies',
    fitNote: '311/314 Shaping Plus lines include stretch recovery; 100% cotton 501 Big & Tall fits snugger at the seat.',
    confidenceScore: 94,
    conversionTip: 'Measure waist at belt line; add +1" for rigid selvedge denim.',
  },
  {
    id: 'nike-extended',
    name: 'Nike Extended Sizes',
    range: '1X–4X · Tall LT–4XLT',
    category: 'Unisex Extended',
    fitStatus: 'small',
    fitBadge: 'Athletic Trim · Consider +1 Up',
    fitNote: 'Extended Dri-FIT tops and leggings hold compression tightly across chest and shoulders. Sneakers run slightly narrow.',
    confidenceScore: 90,
    conversionTip: 'Choose 2E/4E Extra Wide FlyEase or Monarch lines for wide feet.',
  },
  {
    id: 'dxl',
    name: 'Destination XL (DXL)',
    range: '1XL–8XL · 1XLT–6XLT',
    category: 'Men Big & Tall',
    fitStatus: 'true',
    fitBadge: 'True Big & Tall Grading',
    fitNote: 'Separates "Big" (wider chest/waist, standard height) from "Tall" (extra torso & sleeve length for 6\'2"+ frames).',
    confidenceScore: 96,
    conversionTip: 'Use "B" suffix (2XB–6XB) for fuller midsection proportions.',
  },
  {
    id: 'ms-curve',
    name: 'Marks & Spencer Curve',
    range: 'UK 18–28 (EU 46–56)',
    category: 'Women Plus',
    fitStatus: 'true',
    fitBadge: 'Consistent UK Classic Cut',
    fitNote: 'Generous armhole room and true-to-tape waistbands across trousers, knitwear, and extended-band lingerie.',
    confidenceScore: 94,
    conversionTip: 'UK and AU numeric dress sizes match 1:1; subtract 4 for US sizes.',
  },
  {
    id: 'hm-plus',
    name: 'H&M+',
    range: 'XL–4XL (EU 46–58)',
    category: 'Women Plus',
    fitStatus: 'small',
    fitBadge: 'Slimmer EU Block · Check Hip CM',
    fitNote: 'Slightly straighter through the hip compared to US-first brands like Torrid or Lane Bryant.',
    confidenceScore: 86,
    conversionTip: 'US 20W shoppers typically fit EU 52 / 2XL–3XL in H&M+.',
  },
];
