import { type Product } from "@/data/products";

// Preencha com os links reais; valores vazios não aparecem no rodapé.
export const socialLinks = { instagram: "", contact: "" };

// As categorias de cada produto são editadas na lista em products.ts.
// As duas faixas de preço são calculadas automaticamente pelo preço atual.
export const giftSections = [
  { id: "pra-ele", title: "Pra ele" },
  { id: "pra-ela", title: "Pra ela" },
  { id: "pra-casa", title: "Pra casa" },
  { id: "pra-criancas", title: "Pra crianças" },
  { id: "ate-50", title: "Até R$ 50" },
  { id: "ate-100", title: "Até R$ 100" },
  { id: "amigo-secreto", title: "Amigo secreto" },
] as const;

export function productsForSection(items: Product[], section: string) {
  if (section === "ate-50") return items.filter((item) => item.price <= 50);
  if (section === "ate-100") return items.filter((item) => item.price <= 100);
  return items.filter((item) => item.categories?.includes(section));
}

export function daysUntilChristmas(now: Date): number {
  const calendar = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const value = (type: string) => Number(calendar.find((part) => part.type === type)?.value);
  const today = Date.UTC(value("year"), value("month") - 1, value("day"));
  return Math.max(0, Math.round((Date.UTC(2026, 11, 25) - today) / 86_400_000));
}

export function whatsappShareUrl(siteUrl: string) {
  const url = new URL(siteUrl);
  url.hash = "";
  url.search = "";
  return `https://wa.me/?text=${encodeURIComponent(`Presentes de Natal no Oferta Certa: ${url.href}`)}`;
}