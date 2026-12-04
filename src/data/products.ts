// Cadastre aqui somente produtos com dados e links verificados.
// Preço do GTA VI conferido na Amazon Brasil em 29/11/2026.
export type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  affiliateLink: string;
  description: string;
  highlight?: boolean;
  idealFor?: string;
  label?: string;
  categories?: string[];
};

export type UpcomingOffer = {
  id: string;
  slot: number;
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
    categories: ["pra-ele"],
  },
];

export const UPCOMING_OFFER_COUNT = 14;

export const upcomingOffers: UpcomingOffer[] = Array.from(
  { length: UPCOMING_OFFER_COUNT },
  (_, index) => ({
    id: `oferta-em-breve-${String(index + 2).padStart(2, "0")}`,
    slot: index + 2,
  }),
);

export const offerSlotCount = products.length + upcomingOffers.length;

export const discountPercent = (price: number, oldPrice?: number) =>
  oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : null;

export const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
