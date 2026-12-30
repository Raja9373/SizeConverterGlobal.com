import type { PartialTranslationDict } from '../types';

export const PACK: Record<string, PartialTranslationDict> = {
  hi: {
    nav: { shoes: 'जूते', clothing: 'कपड़े', brands: 'ब्रांड्स', vault: 'फैमिली वॉल्ट', guides: 'गाइड' },
    categories: { shoes: 'जूते', clothing: 'कपड़े', bra: 'ब्रा साइज', ring: 'अंगूठी साइज', hat: 'टोपी / कैप', glove: 'दस्ताने', belt: 'बेल्ट' },
    converter: { fromRegion: 'क्षेत्र चुनें', toRegion: 'बदलें', selectSize: 'आपका साइज', copyLink: 'लिंक कॉपी करें', copied: 'लिंक कॉपी हुआ', saveToVault: 'वॉल्ट में सहेजें', quickAnswerLabel: 'त्वरित उत्तर' },
    ruler: { title: 'लाइव माप रूलर', recommendedSize: 'सुझाया गया साइज' },
    brands: { title: 'ब्रांड-टू-ब्रांड फिट मैचर', currentBrand: 'वर्तमान ब्रांड', targetBrand: 'लक्ष्य ब्रांड', recommendedFit: 'सटीक मिलान' },
    vault: { title: 'फैमिली साइज वॉल्ट', printCard: 'साइज कार्ड प्रिंट करें', downloadPng: 'PNG कार्ड सेव करें' },
    sections: { faqTitle: 'अक्सर पूछे जाने वाले प्रश्न', adjacentTitle: 'नजदीकी साइज', trendingTitle: 'लोकप्रिय रूपांतरण' },
    banner: { switchPrompt: 'आपकी ब्राउज़र भाषा है', switchBtn: 'भाषा बदलें', dismissBtn: 'English रखें' },
    searchLanguage: '40 भाषाएँ खोजें...',
  },
  bn: {
    nav: { shoes: 'জুতো', clothing: 'পোশাক', brands: 'ব্র্যান্ড', vault: 'ফ্যামিলি ভল্ট', guides: 'গাইড' },
    categories: { shoes: 'জুতো', clothing: 'পোশাক', bra: 'ব্রা সাইজ', ring: 'আংটি সাইজ', hat: 'টুপি', glove: 'দস্তানা', belt: 'বেল্ট' },
    converter: { fromRegion: 'অঞ্চল থেকে', toRegion: 'রূপান্তর করুন', selectSize: 'আপনার সাইজ', copyLink: 'লিংক কপি করুন', quickAnswerLabel: 'দ্রুত উত্তর' },
    vault: { title: 'ফ্যামিলি সাইজ ভল্ট', printCard: 'কার্ড প্রিন্ট করুন' },
    sections: { faqTitle: 'সাধারণ জিজ্ঞাসা', trendingTitle: 'জনপ্রিয় রূপান্তর' },
    banner: { switchPrompt: 'আপনার ব্রাউজার ভাষা হলো', switchBtn: 'ভাষা পরিবর্তন', dismissBtn: 'English রাখুন' },
  },
  id: {
    nav: { shoes: 'Sepatu', clothing: 'Pakaian', brands: 'Merek', vault: 'Brankas Keluarga', guides: 'Panduan' },
    categories: { shoes: 'Sepatu', clothing: 'Pakaian', bra: 'Ukuran Bra', ring: 'Ukuran Cincin', hat: 'Topi', glove: 'Sarung Tangan', belt: 'Ikat Pinggang' },
    converter: { fromRegion: 'Dari Wilayah', toRegion: 'Ke Wilayah', selectSize: 'Ukuran Anda', copyLink: 'Salin Tautan', copied: 'Disalin', quickAnswerLabel: 'Jawaban Cepat' },
    vault: { title: 'Brankas Ukuran Keluarga', printCard: 'Cetak Kartu', downloadPng: 'Simpan PNG' },
    sections: { faqTitle: 'Pertanyaan Umum', trendingTitle: 'Konversi Populer' },
  },
  ms: {
    nav: { shoes: 'Kasut', clothing: 'Pakaian', brands: 'Jenama', vault: 'Bilik Keluarga', guides: 'Panduan' },
    categories: { shoes: 'Kasut', clothing: 'Pakaian', bra: 'Saiz Bra', ring: 'Saiz Cincin', hat: 'Topi', glove: 'Sarung Tangan', belt: 'Tali Pinggang' },
    converter: { fromRegion: 'Dari Wilayah', toRegion: 'Ke Wilayah', selectSize: 'Saiz Anda', copyLink: 'Salin Pautan', quickAnswerLabel: 'Jawapan Pantas' },
  },
  th: {
    nav: { shoes: 'รองเท้า', clothing: 'เสื้อผ้า', brands: 'แบรนด์', vault: 'ตู้ขนาดครอบครัว', guides: 'คู่มือ' },
    categories: { shoes: 'รองเท้า', clothing: 'เสื้อผ้า', bra: 'ขนาดชุดชั้นใน', ring: 'ขนาดแหวน', hat: 'หมวก', glove: 'ถุงมือ', belt: 'เข็มขัด' },
    converter: { fromRegion: 'จากภูมิภาค', toRegion: 'แปลงเป็น', selectSize: 'ขนาดของคุณ', copyLink: 'คัดลอกลิงก์', quickAnswerLabel: 'คำตอบด่วน' },
    sections: { faqTitle: 'คำถามที่พบบ่อย', trendingTitle: 'การแปลงยอดนิยม' },
  },
  vi: {
    nav: { shoes: 'Giày', clothing: 'Quần áo', brands: 'Thương hiệu', vault: 'Hồ sơ gia đình', guides: 'Hướng dẫn' },
    categories: { shoes: 'Giày dép', clothing: 'Quần áo', bra: 'Cỡ áo ngực', ring: 'Cỡ nhẫn', hat: 'Mũ / Nón', glove: 'Găng tay', belt: 'Thắt lưng' },
    converter: { fromRegion: 'Từ khu vực', toRegion: 'Sang khu vực', selectSize: 'Cỡ của bạn', copyLink: 'Sao chép liên kết', quickAnswerLabel: 'Trả lời nhanh' },
    sections: { faqTitle: 'Câu hỏi thường gặp', trendingTitle: 'Chuyển đổi phổ biến' },
  },
};
