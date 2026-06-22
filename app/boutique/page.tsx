import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

import { collections } from "@/data/collections";

export default function BoutiquePage() {
  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-16">
        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 p-8 shadow-premium md:p-12 lg:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(255,95,162,0.13),transparent_24rem),radial-gradient(circle_at_82%_0%,rgba(255,138,107,0.26),transparent_28rem),radial-gradient(circle_at_52%_100%,rgba(217,180,111,0.28),transparent_30rem),linear-gradient(135deg,rgba(255,250,241,0.94),rgba(248,236,217,0.8),rgba(244,215,199,0.56))]" />
          <BadgePill>Boutique premium</BadgePill>
          <h1 className="mt-6 font-display text-6xl font-bold leading-[0.92] text-ink md:text-8xl">Les Collections</h1>
          <p className="mt-6 max-w-3xl text-xl leading-9 text-ink/70">
            Chaque pièce porte une partie de l’histoire Team Grrr.
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionTitle eyebrow="Introduction" title="Des collections, pas un catalogue" />
          <Card className="bg-white/45">
            <p className="text-xl leading-9 text-ink/70">
              La boutique Team Grrr ne vend pas seulement des vêtements. Elle propose des collections qui racontent l’appartenance, les débuts et l’identité de la Meute.
            </p>
          </Card>
        </section>

        {collections.map((collection) => (
          <section key={collection.title} className="space-y-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <SectionTitle eyebrow="Collection" title={collection.title} description={collection.text} />
              <span className="rounded-full border border-champagne/30 bg-white/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-ink/55">
                Édition mockée
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {collection.products.map((product, index) => (
                <Card key={product.name} className="overflow-hidden p-0">
                  <div className="h-72 bg-[radial-gradient(circle_at_28%_22%,rgba(255,95,162,0.12),transparent_12rem),linear-gradient(135deg,#fffaf1,#f3dfb4,#f4d7c7)] p-6">
                    <div className="flex h-full items-end justify-between">
                      <span className="rounded-full bg-white/55 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-ink/55">
                        Pièce 0{index + 1}
                      </span>
                      <span className="font-display text-5xl font-bold text-ink/40">ᗯ</span>
                    </div>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-roseNeon">{collection.title}</p>
                    <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink">{product.name}</h2>
                    <p className="mt-4 leading-7 text-ink/70">{product.description}</p>
                    <Button href="/boutique" variant="secondary" className="mt-6">Découvrir</Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}

        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-white/45 p-8 text-center shadow-premium md:p-12">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,95,162,0.1),transparent_24rem),linear-gradient(135deg,rgba(255,250,241,0.88),rgba(243,223,180,0.5))]" />
          <p className="mx-auto grid size-14 place-items-center rounded-full border border-champagne/40 bg-champagneLight/60 font-display text-2xl font-bold text-ink">ᗯ</p>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-5xl font-bold leading-tight text-ink">
            Porte l’histoire que tu écris.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ink/70">
            Chaque collection est pensée comme une trace de l’univers Team Grrr.
          </p>
          <Button href="/inscription" className="mt-8">Rejoindre la Meute</Button>
        </section>
      </Container>
    </main>
  );
}
