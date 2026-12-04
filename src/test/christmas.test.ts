import { describe, expect, it } from "vitest";
import { daysUntilChristmas, giftSections, productsForSection, socialLinks, whatsappShareUrl } from "@/data/christmas";
import { products, type Product } from "@/data/products";

describe("Natal 2026", () => {
  it("conta os dias até 25/12/2026 no calendário brasileiro", () => {
    expect(daysUntilChristmas(new Date("2026-12-04T04:47:00Z"))).toBe(21);
    expect(daysUntilChristmas(new Date("2026-12-25T02:59:00Z"))).toBe(1);
    expect(daysUntilChristmas(new Date("2026-12-25T03:00:00Z"))).toBe(0);
    expect(daysUntilChristmas(new Date("2026-12-26T03:00:00Z"))).toBe(0);
  });
  const first = products[0];
  if (!first) throw new Error("Produto existente necessário para os testes");
  const fixtures: Product[] = [50, 50.01, 100, 100.01].map((price) => ({ ...first, price }));
  it("até R$ 50 inclui somente preços até 50 reais", () => {
    expect(productsForSection(fixtures, "ate-50").map((item) => item.price)).toEqual([50]);
  });
  it("até R$ 100 inclui somente preços até 100 reais", () => {
    expect(productsForSection(fixtures, "ate-100").map((item) => item.price)).toEqual([50, 50.01, 100]);
  });
  it("mantém o GTA VI e não o coloca nas faixas de preço menores", () => {
    expect(productsForSection(products, "pra-ele").map((item) => item.id)).toEqual(["gta-vi-ps5"]);
    expect(productsForSection(products, "ate-50")).toEqual([]);
    expect(productsForSection(products, "ate-100")).toEqual([]);
  });
  it("define as sete categorias compartilháveis", () => {
    expect(giftSections.map((section) => section.id)).toEqual(["pra-ele", "pra-ela", "pra-casa", "pra-criancas", "ate-50", "ate-100", "amigo-secreto"]);
  });
  it("deixa os links sociais vazios enquanto não há links reais", () => {
    expect(socialLinks).toEqual({ instagram: "", contact: "" });
  });
  it("compartilha o endereço real do site sem seção ou parâmetros", () => {
    const url = new URL(whatsappShareUrl("https://oferta-certa.pages.dev/?utm_source=test#pra-ele"));
    expect(url.origin).toBe("https://wa.me");
    expect(url.searchParams.get("text")).toBe("Presentes de Natal no Oferta Certa: https://oferta-certa.pages.dev/");
  });
});