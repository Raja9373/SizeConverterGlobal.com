import type { PartialTranslationDict } from '../types';

// RTL locales strictly preserve Western numerals (0-9) for all sizes and measurements.
export const PACK: Record<string, PartialTranslationDict> = {
  ar: {
    nav: { shoes: 'الأحذية', clothing: 'الملابس', brands: 'الماركات', vault: 'خزنة العائلة', guides: 'الأدلة' },
    categories: { shoes: 'الأحذية', clothing: 'الملابس', bra: 'مقاسات الصدرية', ring: 'مقاسات الخاتم', hat: 'القبعات', glove: 'القفازات', belt: 'الأحزمة' },
    converter: { fromRegion: 'من النظام', toRegion: 'إلى النظام', selectSize: 'مقاسك', copyLink: 'نسخ رابط النتيجة', copied: 'تم النسخ', saveToVault: 'حفظ في الخزنة', quickAnswerLabel: 'إجابة سريعة' },
    ruler: { title: 'مسطرة القياس المباشرة', recommendedSize: 'المقاس المقترح' },
    brands: { title: 'مطابقة المقاسات بين الماركات', currentBrand: 'الماركة الحالية', targetBrand: 'الماركة المستهدفة', recommendedFit: 'المقاس المطابق' },
    vault: { title: 'خزنة مقاسات العائلة', printCard: 'طباعة البطاقة', downloadPng: 'حفظ صورة PNG' },
    sections: { faqTitle: 'الأسئلة الشائعة', adjacentTitle: 'مقاسات قريبة', trendingTitle: 'التحويلات الشائعة' },
    banner: { switchPrompt: 'لغة المتصفح المفضلة لديك هي', switchBtn: 'تغيير اللغة', dismissBtn: 'البقاء على الإنجليزية' },
    searchLanguage: 'ابحث في 40 لغة...',
  },
  ur: {
    nav: { shoes: 'جوتے', clothing: 'کپڑے', brands: 'برانڈز', vault: 'فیملی والٹ', guides: 'رہنما' },
    categories: { shoes: 'جوتے', clothing: 'کپڑے', bra: 'برا سائز', ring: 'انگوٹھی سائز', hat: 'ٹوپی', glove: 'دستانے', belt: 'بیلٹ' },
    converter: { fromRegion: 'نظام منتخب کریں', toRegion: 'تبدیل کریں', selectSize: 'آپ کا سائز', copyLink: 'لنک کاپی کریں', quickAnswerLabel: 'فوری جواب' },
    vault: { title: 'فیملی سائز والٹ', printCard: 'کارڈ پرنٹ کریں', downloadPng: 'PNG محفوظ کریں' },
    sections: { faqTitle: 'عام سوالات', trendingTitle: 'مقبول تبدیلیاں' },
  },
  fa: {
    nav: { shoes: 'کفش', clothing: 'لباس', brands: 'برندها', vault: 'کارت خانواده', guides: 'راهنما' },
    categories: { shoes: 'کفش', clothing: 'پوشاک', bra: 'سایز سوتین', ring: 'سایز انگشتر', hat: 'کلاه', glove: 'دستکش', belt: 'کمربند' },
    converter: { fromRegion: 'از منطقه', toRegion: 'به منطقه', selectSize: 'سایز شما', copyLink: 'کپی لینک', quickAnswerLabel: 'پاسخ سریع' },
    vault: { title: 'مجموعه سایز خانواده', printCard: 'چاپ کارت', downloadPng: 'ذخیره PNG' },
    sections: { faqTitle: 'سوالات متداول', trendingTitle: 'تبدیل‌های پرطرفدار' },
  },
  he: {
    nav: { shoes: 'נעליים', clothing: 'ביגוד', brands: 'מותגים', vault: 'כספת משפחתית', guides: 'מדריכים' },
    categories: { shoes: 'נעליים', clothing: 'ביגוד', bra: 'מידות חזייה', ring: 'מידות טבעת', hat: 'כובעים', glove: 'כפפות', belt: 'חגורות' },
    converter: { fromRegion: 'מאזור', toRegion: 'לאזור', selectSize: 'המידה שלך', copyLink: 'העתק קישור', quickAnswerLabel: 'תשובה מהירה' },
    vault: { title: 'כספת מידות משפחתית', printCard: 'הדפס כרטיס', downloadPng: 'שמור PNG' },
    sections: { faqTitle: 'שאלות נפוצות', trendingTitle: 'המרות פופולריות' },
  },
};
