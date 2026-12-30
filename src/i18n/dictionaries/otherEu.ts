import type { PartialTranslationDict } from '../types';

export const PACK: Record<string, PartialTranslationDict> = {
  tr: {
    nav: { shoes: 'Ayakkabı', clothing: 'Giyim', brands: 'Markalar', vault: 'Aile Kartı', guides: 'Rehberler' },
    categories: { shoes: 'Ayakkabı', clothing: 'Giyim', bra: 'Sütyen', ring: 'Yüzük', hat: 'Şapka', glove: 'Eldiven', belt: 'Kemer' },
    converter: { fromRegion: 'Bölgeden', toRegion: 'Bölgeye', selectSize: 'Bedeniniz', copyLink: 'Bağlantıyı Kopyala', quickAnswerLabel: 'Hızlı Yanıt' },
    sections: { faqTitle: 'Sıkça Sorulan Sorular', trendingTitle: 'Popüler Dönüşümler' },
  },
  fi: {
    nav: { shoes: 'Kengät', clothing: 'Vaatteet', brands: 'Brändit', vault: 'Perhekortti', guides: 'Oppaat' },
    categories: { shoes: 'Kengät', clothing: 'Vaatteet', bra: 'Rintaliivit', ring: 'Sormukset', hat: 'Hatut', glove: 'Käsineet', belt: 'Vyöt' },
    converter: { fromRegion: 'Alueesta', toRegion: 'Alueeseen', selectSize: 'Kokosi', copyLink: 'Kopioi linkki' },
  },
  hu: {
    nav: { shoes: 'Cipők', clothing: 'Ruházat', brands: 'Márkák', vault: 'Családi kártya', guides: 'Útmutatók' },
    categories: { shoes: 'Cipők', clothing: 'Ruházat', bra: 'Melltartó', ring: 'Gyűrű', hat: 'Sapka', glove: 'Kesztyű', belt: 'Öv' },
    converter: { fromRegion: 'Régióból', toRegion: 'Régióba', selectSize: 'Méreted', copyLink: 'Link másolása' },
  },
  el: {
    nav: { shoes: 'Παπούτσια', clothing: 'Ρούχα', brands: 'Μάρκες', vault: 'Οικογενειακή κάρτα', guides: 'Οδηγοί' },
    categories: { shoes: 'Παπούτσια', clothing: 'Ρούχα', bra: 'Σουτιέν', ring: 'Δαχτυλίδια', hat: 'Καπέλα', glove: 'Γάντια', belt: 'Ζώνες' },
    converter: { fromRegion: 'Από περιοχή', toRegion: 'Σε περιοχή', selectSize: 'Το μέγεθός σας', copyLink: 'Αντιγραφή συνδέσμου' },
  },
};
