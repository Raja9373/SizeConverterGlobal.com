import type { PartialTranslationDict } from '../types';

export const PACK: Record<string, PartialTranslationDict> = {
  de: {
    nav: { shoes: 'Schuhe', clothing: 'Kleidung', brands: 'Marken', vault: 'Familien-Tresor', guides: 'Ratgeber' },
    categories: { shoes: 'Schuhe', clothing: 'Kleidung', bra: 'BH-Größen', ring: 'Ringgrößen', hat: 'Hüte / Caps', glove: 'Handschuhe', belt: 'Gürtel' },
    converter: { fromRegion: 'Von Region', toRegion: 'Umrechnen in', selectSize: 'Ihre Größe', copyLink: 'Link kopieren', copied: 'Kopiert', saveToVault: 'Speichern', quickAnswerLabel: 'Kurzantwort' },
    ruler: { title: 'Live-Maßlineal', recommendedSize: 'Empfohlen' },
    brands: { title: 'Marken-Passform-Vergleich', currentBrand: 'Aktuelle Marke', targetBrand: 'Zielmarke', recommendedFit: 'Empfehlung' },
    vault: { title: 'Familien-Größenkarte', printCard: 'Karte drucken', downloadPng: 'PNG speichern' },
    sections: { faqTitle: 'Häufige Fragen', adjacentTitle: 'Benachbarte Größen', trendingTitle: 'Beliebte Umrechnungen' },
    banner: { switchPrompt: 'Ihre Browsersprache ist', switchBtn: 'Sprache wechseln', dismissBtn: 'English behalten' },
  },
  nl: {
    nav: { shoes: 'Schoenen', clothing: 'Kleding', brands: 'Merken', vault: 'Gezinskluis', guides: 'Gidsen' },
    categories: { shoes: 'Schoenen', clothing: 'Kleding', bra: 'Bh-maten', ring: 'Ringmaten', hat: 'Hoeden', glove: 'Handschoenen', belt: 'Riemen' },
    converter: { fromRegion: 'Van Regio', toRegion: 'Naar Regio', selectSize: 'Jouw Maat', copyLink: 'Kopieer Link', quickAnswerLabel: 'Snel Antwoord' },
    sections: { faqTitle: 'Veelgestelde Vragen', trendingTitle: 'Populaire Conversies' },
  },
  sv: {
    nav: { shoes: 'Skor', clothing: 'Kläder', brands: 'Märken', vault: 'Familjekort', guides: 'Guider' },
    categories: { shoes: 'Skor', clothing: 'Kläder', bra: 'BH-storlek', ring: 'Ringstorlek', hat: 'Hattar', glove: 'Handskar', belt: 'Bälten' },
    converter: { fromRegion: 'Från Region', toRegion: 'Till Region', selectSize: 'Din Storlek', copyLink: 'Kopiera Länk', quickAnswerLabel: 'Snabbsvar' },
  },
  da: {
    nav: { shoes: 'Sko', clothing: 'Tøj', brands: 'Mærker', vault: 'Familiekort', guides: 'Guides' },
    categories: { shoes: 'Sko', clothing: 'Tøj', bra: 'BH-størrelse', ring: 'Ringstørrelse', hat: 'Hatte', glove: 'Handsker', belt: 'Bælter' },
    converter: { fromRegion: 'Fra Region', toRegion: 'Til Region', selectSize: 'Din Størrelse', copyLink: 'Kopiér Link', quickAnswerLabel: 'Hurtigt Svar' },
  },
  no: {
    nav: { shoes: 'Sko', clothing: 'Klær', brands: 'Merker', vault: 'Familiekort', guides: 'Guider' },
    categories: { shoes: 'Sko', clothing: 'Klær', bra: 'BH-størrelse', ring: 'Ringstørrelse', hat: 'Hatter', glove: 'Hansker', belt: 'Belter' },
    converter: { fromRegion: 'Fra Region', toRegion: 'Til Region', selectSize: 'Din Størrelse', copyLink: 'Kopier Lenke', quickAnswerLabel: 'Raskt Svar' },
  },
};
