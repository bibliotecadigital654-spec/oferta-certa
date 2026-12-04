import { describe, expect, it } from "vitest";

import {
  discountPercent,
  offerSlotCount,
  products,
  upcomingOffers,
} from "@/data/products";

describe("Vitrine de ofertas", () => {
  it("mantém somente o GTA VI como produto cadastrado", () => {
    expect(products.map((product) => product.id)).toEqual(["gta-vi-ps5"]);
  });

  it("cria mais 14 espaços para futuras ofertas", () => {
    expect(upcomingOffers).toHaveLength(14);
  });

  it("exibe pelo menos 15 espaços de oferta com identificadores únicos", () => {
    const ids = [...products, ...upcomingOffers].map((offer) => offer.id);

    expect(offerSlotCount).toBeGreaterThanOrEqual(15);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("preserva o link de afiliado original do GTA VI", () => {
    expect(products[0]?.affiliateLink).toBe("https://link.amazon/B0fiLteZa");
  });

  it("mantém a imagem oficial do GTA VI hospedada pela Amazon", () => {
    expect(products[0]?.image).toMatch(/^https:\/\/m\.media-amazon\.com\/images\/I\//);
  });

  it("não cria preço ou link de compra para espaços ainda não cadastrados", () => {
    for (const offer of upcomingOffers) {
      expect(offer).not.toHaveProperty("price");
      expect(offer).not.toHaveProperty("affiliateLink");
    }
  });

  it("não calcula desconto para o GTA VI sem preço anterior confirmado", () => {
    expect(discountPercent(417.57)).toBeNull();
  });
});
