import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ExternalLink, Gift, MessageCircle, CalendarDays, Heart, House, Baby, User, Tag, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { daysUntilChristmas, giftSections, productsForSection, socialLinks, whatsappShareUrl } from "@/data/christmas";

import {
  products,
  upcomingOffers,
  discountPercent,
  formatBRL,
  type Product,
  type UpcomingOffer,
} from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Oferta Certa — Presentes de Natal 2026" },
      { name: "description", content: "Ofertas selecionadas na Amazon para você presentear sem gastar muito neste Natal." },
      { property: "og:title", content: "Oferta Certa — Presentes de Natal 2026" },
      { property: "og:description", content: "Presentes de Natal com os melhores preços. Confira as ofertas selecionadas na Amazon Brasil." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SLOGAN = "Encontre. Escolha. Aproveite.";
const sectionIcons = [User, Heart, House, Baby, Tag, Tag, Users];

function ChristmasCountdown() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setDays(daysUntilChristmas(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <p className="mt-6 flex min-h-6 items-center gap-2 text-sm text-ink-foreground" aria-live="polite">
      <CalendarDays className="size-4 text-brand-yellow" />
      {days === null ? "Natal · 25/12/2026" : days === 0 ? "Feliz Natal!" : `Faltam ${days} dias para o Natal`}
    </p>
  );
}

function WhatsAppShare() {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(whatsappShareUrl(window.location.href)), []);
  if (!url) return null;
  return (
    <Button asChild className="fixed bottom-4 right-4 z-40 h-12 gap-2 rounded-full bg-christmas-green px-4 text-christmas-foreground shadow-glow hover:bg-christmas-green/90 sm:bottom-6 sm:right-6">
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label="Mandar para alguém pelo WhatsApp">
        <MessageCircle className="size-5" /> Mandar para alguém
      </a>
    </Button>
  );
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src="/oferta-certa-logo.png"
      alt="Oferta Certa"
      className={`rounded-lg object-contain ${className}`}
    />
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-ink/95 text-ink-foreground backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <a href="#inicio" className="flex items-center gap-3">
          <Logo className="h-12 w-auto sm:h-14" />
          <span className="hidden text-sm italic opacity-80 md:inline">{SLOGAN}</span>
        </a>
        <nav className="flex gap-4 text-sm font-medium sm:gap-6">
          <Button asChild variant="ghost" className="h-auto p-0 hover:bg-transparent hover:text-brand-yellow"><a href="#inicio">Início</a></Button>
          <Button asChild variant="ghost" className="h-auto p-0 hover:bg-transparent hover:text-brand-yellow"><a href="#ofertas">Presentes</a></Button>
          <Button asChild variant="ghost" className="h-auto p-0 hover:bg-transparent hover:text-brand-yellow"><a href="#sobre">Sobre</a></Button>
        </nav>
      </div>
    </header>
  );
}

function ProductCard({ p }: { p: Product }) {
  const off = discountPercent(p.price, p.oldPrice);
  return (
    <article className={`relative flex flex-col overflow-hidden rounded-lg border bg-card transition motion-safe:hover:-translate-y-1 hover:shadow-glow ${p.highlight ? "ring-2 ring-primary" : ""}`}>
      {p.label?.trim() && <span className="absolute right-3 top-3 z-10 max-w-[70%] rounded-md bg-christmas-green px-3 py-1 text-xs font-bold text-christmas-foreground">{p.label}</span>}
      {off !== null && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-gradient-brand px-3 py-1 text-xs font-bold text-primary-foreground">-{off}%</span>
      )}
      <img src={p.image} alt={p.name} loading="lazy" decoding="async" width={600} height={600} className="aspect-square w-full bg-muted object-contain" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg leading-tight">{p.name}</h3>
        <p className="text-sm text-muted-foreground">{p.description}</p>
        {p.idealFor?.trim() && <p className="text-sm text-christmas-green"><span className="font-bold">Ideal para:</span> {p.idealFor}</p>}
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-2xl font-bold">{formatBRL(p.price)}</span>
          {p.oldPrice && <span className="text-sm text-muted-foreground line-through">{formatBRL(p.oldPrice)}</span>}
        </div>
        <Button asChild className="mt-2 h-12 bg-gradient-brand font-bold text-primary-foreground hover:brightness-105">
          <a href={p.affiliateLink} target="_blank" rel="noopener noreferrer sponsored">VER NA AMAZON <ExternalLink /></a>
        </Button>
      </div>
    </article>
  );
}

function UpcomingOfferCard({ offer }: { offer: UpcomingOffer }) {
  return (
    <article
      aria-label={`Espaço para oferta ${offer.slot}`}
      className="flex flex-col overflow-hidden rounded-lg border border-dashed bg-card"
    >
      <div className="flex aspect-square w-full flex-col items-center justify-center gap-4 bg-muted px-6 text-center">
        <span aria-hidden="true" className="font-display text-7xl text-muted-foreground/30">+</span>
        <div>
          <p className="font-display text-2xl">OFERTA</p>
          <p className="mt-1 font-medium text-muted-foreground">EM BREVE</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg leading-tight">Espaço para nova oferta</h3>
         <p className="text-sm text-muted-foreground">Novos presentes em breve.</p>
        <span className="mt-auto cursor-not-allowed rounded-xl bg-muted px-4 py-3 text-center font-bold text-muted-foreground">
          EM BREVE
        </span>
      </div>
    </article>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <section id="inicio" className="border-b-4 border-christmas-green bg-ink text-ink-foreground">
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-bold text-brand-yellow"><Gift className="size-5" /> NATAL 2026 · OFERTA CERTA</p>
            <h1 className="max-w-3xl text-3xl leading-tight sm:text-5xl lg:text-6xl">
              Presentes de Natal com os <span className="text-gradient-brand">melhores preços</span>
            </h1>
            <p className="mt-5 max-w-xl text-base opacity-80 sm:text-lg">
              Ofertas selecionadas na Amazon para você presentear sem gastar muito.
            </p>
            <Button asChild className="mt-6 h-12 bg-gradient-brand px-8 font-bold text-primary-foreground shadow-glow hover:brightness-105"><a href="#ofertas">Ver presentes <ArrowDown /></a></Button>
            <ChristmasCountdown />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-4">
        <p className="text-xs leading-relaxed text-muted-foreground">Como associado da Amazon, o Oferta Certa recebe por compras qualificadas. Preços e disponibilidade podem mudar. Confira sempre na Amazon.</p>
      </div>

      <section id="ofertas" className="mx-auto max-w-6xl px-4 pb-8 pt-6">
        <h2 className="text-2xl sm:text-3xl">Presentes de Natal</h2>
        <nav aria-label="Categorias de presentes" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {giftSections.map((section, index) => {
            const Icon = sectionIcons[index] ?? Gift;
            return <Button key={section.id} asChild variant="outline" className="h-20 flex-col gap-2 whitespace-normal px-2 text-center hover:border-christmas-red hover:text-christmas-red"><a href={`#${section.id}`}><Icon className="text-christmas-red" />{section.title}</a></Button>;
          })}
        </nav>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-16">
        {giftSections.map((section, index) => (
          <section key={section.id} id={section.id} className="border-t py-10">
            <h2 className="flex items-center gap-3 text-2xl sm:text-3xl"><Gift className="size-6 shrink-0 text-christmas-red" />{section.title}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {productsForSection(products, section.id).map((p) => <ProductCard key={p.id} p={p} />)}
              {upcomingOffers.slice(index * 2, index * 2 + 2).map((offer) => <UpcomingOfferCard key={offer.id} offer={offer} />)}
            </div>
          </section>
        ))}
        </div>

      <section id="sobre" className="bg-muted">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center">
          <h2 className="text-3xl sm:text-4xl">Sobre o Oferta Certa</h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            O Oferta Certa seleciona ofertas na Amazon Brasil para ajudar você a encontrar bons presentes com mais praticidade.
          </p>
          <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
            <article className="rounded-2xl border bg-card p-6">
              <span className="text-sm font-bold text-brand-orange">01</span>
              <h3 className="mt-3 text-lg">Seleção especial</h3>
              <p className="mt-2 text-sm text-muted-foreground">Oportunidades escolhidas para facilitar a sua busca.</p>
            </article>
            <article className="rounded-2xl border bg-card p-6">
              <span className="text-sm font-bold text-brand-orange">02</span>
              <h3 className="mt-3 text-lg">Sempre novidades</h3>
              <p className="mt-2 text-sm text-muted-foreground">Novos produtos e ofertas adicionados ao longo do tempo.</p>
            </article>
            <article className="rounded-2xl border bg-card p-6">
              <span className="text-sm font-bold text-brand-orange">03</span>
              <h3 className="mt-3 text-lg">Direto para a Amazon</h3>
              <p className="mt-2 text-sm text-muted-foreground">Você confere os detalhes e finaliza a compra na Amazon.</p>
            </article>
          </div>
        </div>
      </section>

      <footer className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-12 text-center">
          <Logo className="h-20 w-auto" />
          <p className="italic opacity-80">{SLOGAN}</p>
          {(socialLinks.instagram.trim() || socialLinks.contact.trim()) && <div className="flex gap-6 text-sm font-medium">
            {socialLinks.instagram.trim() && <Button asChild variant="ghost" className="hover:bg-transparent hover:text-brand-yellow"><a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></Button>}
            {socialLinks.contact.trim() && <Button asChild variant="ghost" className="hover:bg-transparent hover:text-brand-yellow"><a href={socialLinks.contact}>Contato</a></Button>}
          </div>}
        </div>
      </footer>
      <WhatsAppShare />
    </div>
  );
}
