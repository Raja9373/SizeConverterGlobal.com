import type { PartialTranslationDict } from '../types';

export const PACK: Record<string, PartialTranslationDict> = {
  ru: {
    nav: { shoes: 'Обувь', clothing: 'Одежда', brands: 'Бренды', vault: 'Карта семьи', guides: 'Гиды' },
    categories: { shoes: 'Обувь', clothing: 'Одежда', bra: 'Бюстгальтеры', ring: 'Кольца', hat: 'Головные уборы', glove: 'Перчатки', belt: 'Ремни' },
    converter: { fromRegion: 'Из региона', toRegion: 'В регион', selectSize: 'Ваш размер', copyLink: 'Копировать ссылку', copied: 'Скопировано', quickAnswerLabel: 'Быстрый ответ' },
    vault: { title: 'Семейная карта размеров', printCard: 'Печать карты', downloadPng: 'Сохранить PNG' },
    sections: { faqTitle: 'Частые вопросы', trendingTitle: 'Популярные конвертации' },
  },
  uk: {
    nav: { shoes: 'Взуття', clothing: 'Одяг', brands: 'Бренди', vault: 'Картка родини', guides: 'Гіди' },
    categories: { shoes: 'Взуття', clothing: 'Одяг', bra: 'Бюстгальтери', ring: 'Каблучки', hat: 'Капелюхи', glove: 'Рукавички', belt: 'Ремені' },
    converter: { fromRegion: 'З регіону', toRegion: 'У регіон', selectSize: 'Ваш розмір', copyLink: 'Копіювати посилання', quickAnswerLabel: 'Швидка відповідь' },
  },
  pl: {
    nav: { shoes: 'Buty', clothing: 'Odzież', brands: 'Marki', vault: 'Karta rodziny', guides: 'Poradniki' },
    categories: { shoes: 'Obuwie', clothing: 'Odzież', bra: 'Biustonosze', ring: 'Pierścionki', hat: 'Czapki', glove: 'Rękawiczki', belt: 'Paski' },
    converter: { fromRegion: 'Z regionu', toRegion: 'Na region', selectSize: 'Twój rozmiar', copyLink: 'Kopiuj link', quickAnswerLabel: 'Szybka odpowiedź' },
  },
  cs: {
    nav: { shoes: 'Obuv', clothing: 'Oblečení', brands: 'Značky', vault: 'Rodinná karta', guides: 'Průvodci' },
    categories: { shoes: 'Obuv', clothing: 'Oblečení', bra: 'Podprsenky', ring: 'Prsteny', hat: 'Klobouky', glove: 'Rukavice', belt: 'Opasky' },
    converter: { fromRegion: 'Z regionu', toRegion: 'Do regionu', selectSize: 'Vaše velikost', copyLink: 'Kopírovat odkaz' },
  },
  sk: {
    nav: { shoes: 'Obuv', clothing: 'Oblečenie', brands: 'Značky', vault: 'Rodinná karta', guides: 'Sprievodca' },
    converter: { fromRegion: 'Z regiónu', toRegion: 'Do regiónu', selectSize: 'Vaša veľkosť', copyLink: 'Kopírovať odkaz' },
  },
  bg: {
    nav: { shoes: 'Обувки', clothing: 'Дрехи', brands: 'Марки', vault: 'Семеен списък', guides: 'Ръководства' },
    converter: { fromRegion: 'От регион', toRegion: 'Към регион', selectSize: 'Вашият размер', copyLink: 'Копирай линк' },
  },
  hr: {
    nav: { shoes: 'Obuća', clothing: 'Odjeća', brands: 'Brendovi', vault: 'Obiteljska karta', guides: 'Vodiči' },
    converter: { fromRegion: 'Iz regije', toRegion: 'U regiju', selectSize: 'Vaša veličina', copyLink: 'Kopiraj poveznicu' },
  },
  sl: {
    nav: { shoes: 'Čevlji', clothing: 'Oblačila', brands: 'Znamke', vault: 'Družinska karta', guides: 'Vodniki' },
    converter: { fromRegion: 'Iz regije', toRegion: 'V regijo', selectSize: 'Vaša velikost', copyLink: 'Kopiraj povezavo' },
  },
  sr: {
    nav: { shoes: 'Обућа', clothing: 'Одећа', brands: 'Брендови', vault: 'Породична карта', guides: 'Водичи' },
    converter: { fromRegion: 'Из региона', toRegion: 'У регион', selectSize: 'Ваша величина', copyLink: 'Копирај линк' },
  },
  et: {
    nav: { shoes: 'Jalanõud', clothing: 'Riided', brands: 'Brändid', vault: 'Perekaart', guides: 'Juhendid' },
    converter: { fromRegion: 'Piirkonnast', toRegion: 'Piirkonda', selectSize: 'Teie suurus', copyLink: 'Kopeeri link' },
  },
  lv: {
    nav: { shoes: 'Apavi', clothing: 'Apģērbs', brands: 'Zīmoli', vault: 'Ģimenes karte', guides: 'Ceļveži' },
    converter: { fromRegion: 'No reģiona', toRegion: 'Uz reģionu', selectSize: 'Jūsu izmērs', copyLink: 'Kopēt saiti' },
  },
  lt: {
    nav: { shoes: 'Batai', clothing: 'Drabužiai', brands: 'Prekių ženklai', vault: 'Šeimos kortelė', guides: 'Gidai' },
    converter: { fromRegion: 'Iš regiono', toRegion: 'Į regioną', selectSize: 'Jūsų dydis', copyLink: 'Kopijuoti nuorodą' },
  },
};
