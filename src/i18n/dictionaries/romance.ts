import type { PartialTranslationDict } from '../types';

export const PACK: Record<string, PartialTranslationDict> = {
  es: {
    nav: { shoes: 'Zapatos', clothing: 'Ropa', brands: 'Marcas', vault: 'Bóveda Familiar', guides: 'Guías' },
    categories: { shoes: 'Calzado', clothing: 'Ropa', bra: 'Tallas de Sujetador', ring: 'Tallas de Anillo', hat: 'Sombreros', glove: 'Guantes', belt: 'Cinturones' },
    converter: { fromRegion: 'Desde Región', toRegion: 'Convertir A', selectSize: 'Tu Talla', copyLink: 'Copiar Enlace', copied: 'Copiado', saveToVault: 'Guardar', quickAnswerLabel: 'Respuesta Rápida' },
    ruler: { title: 'Regla de Medición en Vivo', recommendedSize: 'Recomendada' },
    brands: { title: 'Comparador de Tallas por Marca', currentBrand: 'Marca Actual', targetBrand: 'Marca Destino', recommendedFit: 'Equivalencia' },
    vault: { title: 'Bóveda de Tallas Familiar', printCard: 'Imprimir Tarjeta', downloadPng: 'Guardar PNG' },
    sections: { faqTitle: 'Preguntas Frecuentes', adjacentTitle: 'Tallas Cercanas', trendingTitle: 'Conversiones Populares' },
    banner: { switchPrompt: 'Detectamos que tu navegador prefiere', switchBtn: 'Cambiar Idioma', dismissBtn: 'Seguir en English' },
    searchLanguage: 'Buscar 40 idiomas...',
  },
  fr: {
    nav: { shoes: 'Chaussures', clothing: 'Vêtements', brands: 'Marques', vault: 'Coffre Famille', guides: 'Guides' },
    categories: { shoes: 'Chaussures', clothing: 'Vêtements', bra: 'Soutiens-gorge', ring: 'Bagues', hat: 'Chapeaux', glove: 'Gants', belt: 'Ceintures' },
    converter: { fromRegion: 'Région source', toRegion: 'Convertir en', selectSize: 'Votre Taille', copyLink: 'Copier le lien', copied: 'Copié', saveToVault: 'Enregistrer', quickAnswerLabel: 'Réponse Rapide' },
    ruler: { title: 'Règle de Mesure en Direct', recommendedSize: 'Recommandée' },
    brands: { title: 'Comparateur de Marques', currentBrand: 'Marque Actuelle', targetBrand: 'Marque Cible', recommendedFit: 'Taille Conseillée' },
    vault: { title: 'Coffre de Tailles Familial', printCard: 'Imprimer la carte', downloadPng: 'Télécharger PNG' },
    sections: { faqTitle: 'Questions Fréquentes', adjacentTitle: 'Tailles Voisines', trendingTitle: 'Conversions Populaires' },
    banner: { switchPrompt: 'Votre navigateur préfère', switchBtn: 'Changer de langue', dismissBtn: 'Rester en English' },
  },
  it: {
    nav: { shoes: 'Scarpe', clothing: 'Abbigliamento', brands: 'Brand', vault: 'Archivio Famiglia', guides: 'Guide' },
    categories: { shoes: 'Calzature', clothing: 'Abbigliamento', bra: 'Reggiseni', ring: 'Anelli', hat: 'Cappelli', glove: 'Guanti', belt: 'Cinture' },
    converter: { fromRegion: 'Da Regione', toRegion: 'Converti In', selectSize: 'La tua Taglia', copyLink: 'Copia Link', copied: 'Copiato', quickAnswerLabel: 'Risposta Rapida' },
    vault: { title: 'Archivio Taglie Famiglia', printCard: 'Stampa Scheda', downloadPng: 'Salva PNG' },
    sections: { faqTitle: 'Domande Frequenti', trendingTitle: 'Conversioni Popolari' },
  },
  pt: {
    nav: { shoes: 'Calçados', clothing: 'Roupas', brands: 'Marcas', vault: 'Cofre da Família', guides: 'Guias' },
    categories: { shoes: 'Calçados', clothing: 'Roupas', bra: 'Sutiãs', ring: 'Anéis', hat: 'Chapéus', glove: 'Luvas', belt: 'Cintos' },
    converter: { fromRegion: 'Da Região', toRegion: 'Converter Para', selectSize: 'Seu Tamanho', copyLink: 'Copiar Link', copied: 'Copiado', quickAnswerLabel: 'Resposta Rápida' },
    vault: { title: 'Cofre de Tamanhos da Família', printCard: 'Imprimir Cartão', downloadPng: 'Salvar PNG' },
    sections: { faqTitle: 'Perguntas Frequentes', trendingTitle: 'Conversões Populares' },
  },
  ro: {
    nav: { shoes: 'Încălțăminte', clothing: 'Îmbrăcăminte', brands: 'Branduri', vault: 'Seif Familie', guides: 'Ghiduri' },
    categories: { shoes: 'Pantofi', clothing: 'Haine', bra: 'Sutiene', ring: 'Inele', hat: 'Pălării', glove: 'Mănuși', belt: 'Curele' },
    converter: { fromRegion: 'Din Regiune', toRegion: 'În Regiune', selectSize: 'Mărimea Ta', copyLink: 'Copiază Link', quickAnswerLabel: 'Răspuns Rapid' },
  },
};
