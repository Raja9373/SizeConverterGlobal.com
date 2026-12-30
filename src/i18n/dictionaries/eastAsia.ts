import type { PartialTranslationDict } from '../types';

export const PACK: Record<string, PartialTranslationDict> = {
  ja: {
    nav: { shoes: '靴', clothing: '衣類', brands: 'ブランド', vault: '家族サイズ帳', guides: 'ガイド' },
    categories: { shoes: 'シューズ', clothing: 'アパレル', bra: 'ブラサイズ', ring: '指輪サイズ', hat: '帽子', glove: '手袋', belt: 'ベルト' },
    converter: { fromRegion: '変換元', toRegion: '変換先', selectSize: 'あなたのサイズ', copyLink: 'リンクをコピー', copied: 'コピー済み', saveToVault: '保存', quickAnswerLabel: 'クイック回答' },
    ruler: { title: 'ライブ測定ルーラー', recommendedSize: '推奨サイズ' },
    brands: { title: 'ブランド間サイズ比較', currentBrand: '現在のブランド', targetBrand: '比較先ブランド', recommendedFit: '推奨フィット' },
    vault: { title: '家族サイズ帳', printCard: 'カードを印刷', downloadPng: 'PNG保存' },
    sections: { faqTitle: 'よくある質問', adjacentTitle: '関連サイズ', trendingTitle: '人気のサイズ換算' },
    banner: { switchPrompt: 'ブラウザの優先言語は', switchBtn: '言語を切り替える', dismissBtn: 'Englishのまま' },
  },
  ko: {
    nav: { shoes: '신발', clothing: '의류', brands: '브랜드', vault: '가족 사이즈함', guides: '가이드' },
    categories: { shoes: '신발', clothing: '의류', bra: '브라 사이즈', ring: '반지 호수', hat: '모자', glove: '장갑', belt: '벨트' },
    converter: { fromRegion: '변환 기준', toRegion: '변환 결과', selectSize: '내 사이즈', copyLink: '링크 복사', copied: '복사됨', quickAnswerLabel: '빠른 답변' },
    vault: { title: '가족 사이즈 보관함', printCard: '카드 인쇄', downloadPng: 'PNG 저장' },
    sections: { faqTitle: '자주 묻는 질문', trendingTitle: '인기 사이즈 변환' },
  },
  zh: {
    nav: { shoes: '鞋码', clothing: '服装', brands: '品牌', vault: '家庭尺码库', guides: '指南' },
    categories: { shoes: '鞋履', clothing: '服装', bra: '文胸尺码', ring: '戒指尺码', hat: '帽子', glove: '手套', belt: '腰带' },
    converter: { fromRegion: '源地区', toRegion: '目标地区', selectSize: '当前尺码', copyLink: '复制链接', copied: '已复制', saveToVault: '保存', quickAnswerLabel: '快速答案' },
    ruler: { title: '实时测量尺', recommendedSize: '推荐尺码' },
    brands: { title: '品牌尺码对比', currentBrand: '当前品牌', targetBrand: '目标品牌', recommendedFit: '推荐匹配' },
    vault: { title: '家庭尺码档案', printCard: '打印尺码卡', downloadPng: '保存PNG图片' },
    sections: { faqTitle: '常见问题', adjacentTitle: '相近尺码', trendingTitle: '热门换算' },
    banner: { switchPrompt: '检测到您的浏览器语言偏好为', switchBtn: '切换语言', dismissBtn: '保持English' },
  },
};
