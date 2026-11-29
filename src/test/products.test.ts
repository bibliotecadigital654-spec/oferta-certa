import { describe, expect, it } from "vitest";

import { discountPercent, products } from "@/data/products";

describe("Ofertas da semana", () => {
  it("mantém exatamente seis produtos, com identificadores únicos", () => {
    expect(products).toHaveLength(6);
    expect(new Set(products.map((product) => product.id)).size).toBe(6);
  });

  it("preserva os seis links de afiliado fornecidos, na ordem enviada", () => {
    expect(products.map((product) => product.affiliateLink)).toEqual([
      "https://link.amazon/B0fiLteZa",
      "https://link.amazon/B0aWLRTBV",
      "https://link.amazon/B0hz7OQLO",
      "https://link.amazon/B00IiSQMr",
      "https://link.amazon/B0aQHBsvP",
      "https://link.amazon/B02mDESWR",
    ]);
  });

  it("usa somente imagens oficiais hospedadas pela Amazon", () => {
    for (const product of products) {
      expect(product.image).toMatch(/^https:\/\/m\.media-amazon\.com\/images\/I\//);
    }
  });

  it("calcula os descontos a partir dos preços confirmados", () => {
    expect(discountPercent(417.57)).toBeNull();
    expect(discountPercent(185.25, 549)).toBe(66);
    expect(discountPercent(164.9, 319)).toBe(48);
    expect(discountPercent(179.11, 279.9)).toBe(36);
    expect(discountPercent(1846.29, 3599)).toBe(49);
    expect(discountPercent(5399.1, 8473.06)).toBe(36);
  });
});
