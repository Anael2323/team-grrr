import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

import { constitutionArticles } from "@/data/constitution";

export default function ConstitutionPage() {
  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-16">
        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 p-8 shadow-premium md:p-12 lg:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(255,95,162,0.13),transparent_24rem),radial-gradient(circle_at_82%_0%,rgba(217,180,111,0.28),transparent_28rem),linear-gradient(135deg,rgba(255,250,241,0.94),rgba(248,236,217,0.8),rgba(244,215,199,0.5))]" />
          <BadgePill>Texte fondateur</BadgePill>
          <h1 className="mt-6 font-display text-6xl font-bold leading-[0.92] text-ink md:text-8xl">Constitution</h1>
          <p className="mt-6 max-w-3xl text-xl leading-9 text-ink/70">
            Les valeurs qui protègent l’esprit de Team Grrr.
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionTitle eyebrow="Introduction" title="Un pacte simple et mémorable" />
          <Card className="bg-white/45">
            <p className="text-xl leading-9 text-ink/70">
              La Constitution n’est pas un simple règlement. Elle définit l’esprit de la Meute, la manière dont les membres écrivent leur histoire et protègent l’héritage de Team Grrr.
            </p>
          </Card>
        </section>

        <section>
          <SectionTitle
            eyebrow="Les 10 articles"
            title="Les phrases qui guident la Meute"
            description="Courtes, symboliques et mémorables : ces règles posent l’esprit Team Grrr sans l’alourdir."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {constitutionArticles.map((article) => (
              <Card key={article.number} className="bg-sand-50/55">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-roseNeon">{article.number}</p>
                <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-ink">{article.title}</h2>
              </Card>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-white/45 p-8 text-center shadow-premium md:p-12">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,95,162,0.1),transparent_24rem),linear-gradient(135deg,rgba(255,250,241,0.88),rgba(243,223,180,0.5))]" />
          <p className="mx-auto grid size-14 place-items-center rounded-full border border-champagne/40 bg-champagneLight/60 font-display text-2xl font-bold text-ink">ᗯ</p>
          <h2 className="mt-6 font-display text-5xl font-bold text-ink">Rejoins la Meute.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ink/70">
            En rejoignant Team Grrr, chaque membre accepte de participer à une communauté fondée sur le respect, l’histoire et l’héritage.
          </p>
          <Button href="/inscription" className="mt-8">Rejoindre Team Grrr</Button>
        </section>
      </Container>
    </main>
  );
}
