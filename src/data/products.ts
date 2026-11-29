// Edite somente esta lista para trocar os 6 produtos da semana.
// Preços e preços anteriores conferidos na Amazon Brasil em 29/11/2026.
export type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  affiliateLink: string;
  description: string;
  highlight?: boolean;
};

export const products: Product[] = [
  {
    id: "gta-vi-ps5",
    name: "Grand Theft Auto VI - PlayStation 5",
    image: "https://m.media-amazon.com/images/I/81o4MCqBv5L._AC_SL1500_.jpg",
    price: 417.57,
    affiliateLink: "https://link.amazon/B0fiLteZa",
    description: "Inclui pôster dupla-face de GTA VI. Produto com código para download dentro da caixa; não contém disco.",
    highlight: true,
  },
  {
    id: "samsung-galaxy-fit3",
    name: "Smartwatch Samsung Galaxy Fit3 Display 1.6\" Grafite",
    image: "https://m.media-amazon.com/images/I/61o3-pf41tL._AC_SL1500_.jpg",
    price: 185.25,
    oldPrice: 549,
    affiliateLink: "https://link.amazon/B0aWLRTBV",
    description: "Smartwatch Samsung Galaxy Fit3 com display de 1,6\" na cor grafite.",
  },
  {
    id: "electrolux-stk15",
    name: "Aspirador de Pó Vertical 2 em 1 Electrolux STK15, 127V, 1,6L",
    image: "https://m.media-amazon.com/images/I/31RDw6Caq9L._AC_SL1000_.jpg",
    price: 164.9,
    oldPrice: 319,
    affiliateLink: "https://link.amazon/B0hz7OQLO",
    description: "Aspirador vertical e de mão 2 em 1, com reservatório de 1,6 L e filtro HEPA Allergy Protect.",
  },
  {
    id: "wap-flow-turbo",
    name: "WAP Ventilador de Mesa e Parede 50cm FLOW TURBO, com Tecnologia Silenciosa e Econômica, 8 Pás e 3 Velocidades, 180W 220V",
    image: "https://m.media-amazon.com/images/I/8194vs7pwxL._AC_SL1500_.jpg",
    price: 179.11,
    oldPrice: 279.9,
    affiliateLink: "https://link.amazon/B00IiSQMr",
    description: "Ventilador 2 em 1 para mesa ou parede, com 8 pás, 3 velocidades e selo PROCEL Triplo A.",
  },
  {
    id: "dreame-d15-plus",
    name: "DREAME D15 Plus Robô Aspirador e Passa Pano com Autoesvaziamento, Sucção 13.000 Pa, Smart Pathfinder, Carpet Boost, Mapeamento Multinível, Bateria de 300 min, Alexa, Google e Siri, 127V",
    image: "https://m.media-amazon.com/images/I/61N-ZmR2MxL._AC_SL1500_.jpg",
    price: 1846.29,
    oldPrice: 3599,
    affiliateLink: "https://link.amazon/B0aQHBsvP",
    description: "Robô aspirador e passa pano com autoesvaziamento, sucção de 13.000 Pa e compatibilidade com Alexa, Google e Siri.",
  },
  {
    id: "samsung-galaxy-z-fold6",
    name: "Smartphone Samsung Galaxy Z Fold6 512GB 5G, 12GB RAM Tela 7.60 - Azul",
    image: "https://m.media-amazon.com/images/I/51As-V8OzrL._AC_SL1000_.jpg",
    price: 5399.1,
    oldPrice: 8473.06,
    affiliateLink: "https://link.amazon/B02mDESWR",
    description: "Tela Infinita Dobrável de 7,6\" AMOLED Dinâmico 2x, com suporte para S Pen.",
  },
];

export const discountPercent = (price: number, oldPrice?: number) =>
  oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : null;

export const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
