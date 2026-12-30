import { useState } from 'react';
import { Download, Plus, Printer, Trash2 } from 'lucide-react';
import { REGIONS, type FamilyMemberSize, type RegionKey, type SizeCategory } from '../data/types';
import type { TranslationDict } from '../i18n/types';
import { downloadFamilyCardPng } from '../utils/cardCanvas';

interface FamilyVaultProps {
  entries: FamilyMemberSize[];
  currentCategory: SizeCategory;
  currentSubCategory: string;
  currentRegion: RegionKey;
  currentSizeVal: string;
  currentCmVal: string;
  dict: TranslationDict;
  onAddEntry: (entry: Omit<FamilyMemberSize, 'id' | 'updatedAt'>) => void;
  onDeleteEntry: (id: string) => void;
}

export function FamilyVault({
  entries,
  currentCategory,
  currentSubCategory,
  currentRegion,
  currentSizeVal,
  currentCmVal,
  dict,
  onAddEntry,
  onDeleteEntry,
}: FamilyVaultProps) {
  const [name, setName] = useState('');
  const [relation, setRelation] = useState<FamilyMemberSize['relation']>('Self');
  const [brandNote, setBrandNote] = useState('');
  const [formOpen, setFormOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim() || relation;
    onAddEntry({
      memberName: trimmed,
      relation,
      category: currentCategory,
      subCategory: currentSubCategory,
      region: currentRegion,
      sizeValue: currentSizeVal,
      cmValue: currentCmVal,
      brandNote: brandNote.trim() || undefined,
    });
    setName('');
    setBrandNote('');
    setFormOpen(false);
  };

  return (
    <section
      id="family-vault"
      aria-label={dict.vault.title}
      className="print-card rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {dict.vault.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {dict.vault.subtitle}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setFormOpen((v) => !v)}
            className="flex h-9 items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            {dict.vault.addMember}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            {dict.vault.printCard}
          </button>
          <button
            type="button"
            onClick={() => downloadFamilyCardPng(entries)}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {dict.vault.downloadPng}
          </button>
        </div>
      </div>

      {/* Add Entry Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="no-print mt-4 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.2fr_auto] dark:border-slate-800 dark:bg-slate-950/60"
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name (e.g., Maya, Alex, Leo)"
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <select
            value={relation}
            onChange={(e) => setRelation(e.target.value as FamilyMemberSize['relation'])}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            <option value="Self">Self</option>
            <option value="Spouse / Partner">Spouse / Partner</option>
            <option value="Child">Child</option>
            <option value="Parent">Parent</option>
            <option value="Gift">Gift</option>
          </select>
          <input
            type="text"
            value={brandNote}
            onChange={(e) => setBrandNote(e.target.value)}
            placeholder="Brand note (e.g., Nike US 10)"
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <button
            type="submit"
            className="h-10 rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Save {REGIONS[currentRegion].shortLabel} {currentSizeVal}
          </button>
        </form>
      )}

      {/* Print-only title */}
      <div className="print-only mb-3 text-xs text-slate-500">
        SizeConverterGlobal.com · Printable Family Size Chart
      </div>

      {/* Vault Table or Empty State */}
      {entries.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-200 px-5 py-8 text-center dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {dict.vault.emptyTitle}
          </h3>
          <p className="mx-auto mt-1 max-w-md text-xs text-slate-500 dark:text-slate-400">
            {dict.vault.emptyDesc}
          </p>
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-start text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-2.5 pe-4 text-start">Person</th>
                <th className="py-2.5 px-3 text-start">Category</th>
                <th className="py-2.5 px-3 text-start">Saved Size</th>
                <th className="py-2.5 px-3 text-start">Length</th>
                <th className="py-2.5 px-3 text-start">Brand Note</th>
                <th className="no-print py-2.5 ps-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-100 last:border-0 dark:border-slate-800/70"
                >
                  <td className="py-3 pe-4">
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {item.memberName}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {item.relation}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-700 dark:text-slate-300 capitalize">
                    {item.category}
                    <span className="text-xs text-slate-400"> · {item.subCategory}</span>
                  </td>
                  <td className="num-tabular py-3 px-3 font-mono font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    {REGIONS[item.region]?.shortLabel ?? item.region.toUpperCase()}{' '}
                    {item.sizeValue}
                  </td>
                  <td className="num-tabular py-3 px-3 font-mono text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {item.cmValue ? `${item.cmValue} cm` : '—'}
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-400">
                    {item.brandNote || '—'}
                  </td>
                  <td className="no-print py-3 ps-3 text-end">
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(item.id)}
                      aria-label={`Remove ${item.memberName}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="no-print mt-4 text-xs text-slate-400 dark:text-slate-500">
        {dict.vault.localNote}
      </p>
    </section>
  );
}
