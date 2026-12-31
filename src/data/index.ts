import { beltDataset, gloveDataset, hatDataset } from './accessories';
import { braDataset } from './bra';
import { clothingDataset } from './clothing';
import { kidsDataset, maternityDataset, petiteTallDataset } from './kidsMaternityPetite';
import { bigTallDataset, plusSizeDataset } from './plusSize';
import { ringDataset } from './ring';
import { shoesDataset } from './shoes';
import type { CategoryDataset, SizeCategory, SizeRow, SubCategoryData } from './types';

export const ALL_DATASETS: Record<SizeCategory, CategoryDataset> = {
  shoes: shoesDataset,
  clothing: clothingDataset,
  'plus-size': plusSizeDataset,
  'big-tall': bigTallDataset,
  kids: kidsDataset,
  maternity: maternityDataset,
  'petite-tall': petiteTallDataset,
  bra: braDataset,
  ring: ringDataset,
  hat: hatDataset,
  glove: gloveDataset,
  belt: beltDataset,
};

export const CATEGORY_ORDER: SizeCategory[] = [
  'shoes',
  'clothing',
  'plus-size',
  'big-tall',
  'kids',
  'maternity',
  'petite-tall',
  'bra',
  'ring',
  'hat',
  'glove',
  'belt',
];

export function getDataset(category: SizeCategory): CategoryDataset {
  return ALL_DATASETS[category] ?? shoesDataset;
}

export function getSubCategory(
  category: SizeCategory,
  subId?: string
): SubCategoryData {
  const ds = getDataset(category);
  if (!subId) return ds.subCategories[0];
  return ds.subCategories.find((s) => s.id === subId) ?? ds.subCategories[0];
}

export function findClosestRowByCm(rows: SizeRow[], targetCm: number): number {
  let bestIdx = 0;
  let bestDiff = Math.abs(rows[0].measureCm - targetCm);
  for (let i = 1; i < rows.length; i++) {
    const diff = Math.abs(rows[i].measureCm - targetCm);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return bestIdx;
}
