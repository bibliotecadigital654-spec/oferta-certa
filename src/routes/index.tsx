import { createFileRoute } from "@tanstack/react-router";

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
      { title: "Oferta Certa — Ofertas e oportunidades para você" },
      { name: "description", content: "Encontre ofertas selecionadas e novas oportunidades para economizar na Amazon Brasil." },
      { property: "og:title", content: "Oferta Certa — Ofertas em destaque" },
      { property: "og:description", content: "Ofertas selecionadas e novas oportunidades para você economizar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SLOGAN = "Encontre. Escolha. Aproveite.";
const INSTAGRAM_URL = "#";
const CONTACT_URL = "#";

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
          <a href="#inicio" className="hover:text-brand-yellow">Início</a>
          <a href="#ofertas" className="hover:text-brand-yellow">Ofertas</a>
          <a href="#sobre" className="hover:text-brand-yellow">Sobre</a>
        </nav>
      </div>
    </header>
  );
}

function ProductCard({ p }: { p: Product }) {
  const off = discountPercent(p.price, p.oldPrice);
  return (
    <article className={`relative flex flex-col overflow-hidden rounded-2xl border bg-card transition hover:-translate-y-1 hover:shadow-glow ${p.highlight ? "ring-2 ring-primary" : ""}`}>
      {off !== null && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-gradient-brand px-3 py-1 text-xs font-bold text-primary-foreground">-{off}%</span>
      )}
      <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full bg-muted object-cover" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg leading-tight">{p.name}</h3>
        <p className="text-sm text-muted-foreground">{p.description}</p>
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-2xl font-bold">{formatBRL(p.price)}</span>
          {p.oldPrice && <span className="text-sm text-muted-foreground line-through">{formatBRL(p.oldPrice)}</span>}
        </div>
        <a href={p.affiliateLink} target="_blank" rel="noopener noreferrer sponsored"
          className="mt-2 rounded-xl bg-gradient-brand px-4 py-3 text-center font-bold text-primary-foreground transition hover:brightness-105">
          COMPRAR AGORA
        </a>
      </div>
    </article>
  );
}

function UpcomingOfferCard({ offer }: { offer: UpcomingOffer }) {
  return (
    <article
      aria-label={`Espaço para oferta ${offer.slot}`}
      className="flex flex-col overflow-hidden rounded-2xl border border-dashed bg-card"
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
        <p className="text-sm text-muted-foreground">
          Produto, preço e link de compra serão adicionados aqui.
        </p>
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
      <section id="inicio" className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
          <div>
            <h1 className="text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              AS MELHORES <span className="text-gradient-brand">OPORTUNIDADES</span> PARA VOCÊ!
            </h1>
            <p className="mt-5 max-w-xl text-lg opacity-80">
              Encontre ofertas especiais, descubra novidades e aproveite para economizar nas suas próximas compras.
            </p>
            <a href="#ofertas" className="mt-8 inline-block rounded-xl bg-gradient-brand px-8 py-4 font-bold text-primary-foreground shadow-glow transition hover:scale-105">
              EXPLORAR OFERTAS
            </a>
          </div>
          <div className="mx-auto flex aspect-square w-60 flex-col items-center justify-center rounded-full bg-gradient-brand text-center text-primary-foreground shadow-glow sm:w-72">
            <span className="px-6 font-display text-4xl leading-[1.05] sm:text-5xl">OFERTAS</span>
            <span className="mt-3 px-8 font-bold leading-tight">selecionadas para você economizar</span>
          </div>
        </div>
      </section>

      <section id="ofertas" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl sm:text-4xl">Ofertas em Destaque</h2>
        <p className="mt-2 text-muted-foreground">Confira a oferta disponível e acompanhe as próximas novidades.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p.id} p={p} />)}
          {upcomingOffers.map((offer) => <UpcomingOfferCard key={offer.id} offer={offer} />)}
        </div>
      </section>

      <section id="sobre" className="bg-muted">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center">
          <h2 className="text-3xl sm:text-4xl">Mais possibilidades para economizar.</h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            Nosso objetivo é ajudar você a encontrar boas oportunidades e comprar com mais praticidade.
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
          <div className="flex gap-6 text-sm font-medium">
            <a href={INSTAGRAM_URL} className="hover:text-brand-yellow">Instagram</a>
            <a href={CONTACT_URL} className="hover:text-brand-yellow">Contato</a>
          </div>
          <p className="max-w-2xl text-xs opacity-60">
            Como associado da Amazon, o Oferta Certa recebe por compras qualificadas. Os preços e a disponibilidade dos produtos podem mudar a qualquer momento. Consulte as informações atualizadas diretamente na Amazon.
          </p>
        </div>
      </footer>
    </div>
  );
}
