import { BadgePill } from "@/components/ui/badge-pill";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

import { badgeCategories, badges } from "@/data/badges";

const rarityStyles: Record<string, string> = {
  Commun: "bg-sand-50/70 text-ink/65 border-champagne/25",
  Rare: "bg-sky-100/55 text-palm border-sky-200/60",
  Épique: "bg-roseNeon/[0.09] text-roseNeon border-roseNeon/25",
  Légendaire: "bg-champagneLight/65 text-ink border-champagne/45",
};

export default function BadgesPage() {
  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-16">
        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 p-8 shadow-premium md:p-12 lg:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(255,95,162,0.13),transparent_24rem),radial-gradient(circle_at_82%_0%,rgba(217,180,111,0.28),transparent_28rem),linear-gradient(135deg,rgba(255,250,241,0.94),rgba(248,236,217,0.8),rgba(244,215,199,0.5))]" />
          <BadgePill>Galerie prestigieuse</BadgePill>
          <h1 className="mt-6 font-display text-6xl font-bold leading-[0.92] text-ink md:text-8xl">Badges</h1>
          <p className="mt-6 max-w-3xl text-xl leading-9 text-ink/70">
            Chaque badge raconte une partie de ton histoire.
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionTitle eyebrow="Présentation" title="Des signes de parcours" />
          <Card className="bg-white/45">
            <p className="text-xl leading-9 text-ink/70">
              Les badges récompensent les contributions, les accomplissements et les moments marquants vécus dans Team Grrr.
            </p>
          </Card>
        </section>

        <section className="flex flex-wrap gap-3 rounded-[2rem] border border-champagne/25 bg-sand-50/55 p-4 shadow-soft">
          {badgeCategories.map((category, index) => (
            <span
              key={category}
              className={`rounded-full px-5 py-3 text-sm font-bold ${
                index === 0 ? "bg-champagne text-ink shadow-glow" : "bg-white/45 text-ink/65"
              }`}
            >
              {category}
            </span>
          ))}
        </section>

        <section>
          <SectionTitle
            eyebrow="Galerie"
            title="Les badges de Team Grrr"
            description="Une collection mockée pour représenter les traces, les moments et les contributions d’un membre."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {badges.map((badge) => (
              <Card key={`${badge.category}-${badge.name}`} className="bg-sand-50/55">
                <div className="flex items-start justify-between gap-4">
                  <div className="grid size-20 place-items-center rounded-[1.5rem] border border-champagne/35 bg-gradient-to-br from-white via-champagneLight/60 to-apricot shadow-glow">
                    <span className="font-display text-3xl font-bold text-ink">✦</span>
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] ${rarityStyles[badge.rarity]}`}>
                    {badge.rarity}
                  </span>
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-roseNeon">{badge.category}</p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink">{badge.name}</h2>
                <p className="mt-4 leading-7 text-ink/70">{badge.description}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="rounded-[3rem] border border-champagne/30 bg-white/45 p-8 text-center shadow-premium md:p-12">
          <p className="mx-auto grid size-14 place-items-center rounded-full border border-champagne/40 bg-champagneLight/60 font-display text-2xl font-bold text-ink">✦</p>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-5xl font-bold leading-tight text-ink">
            Une histoire se lit aussi à travers ses badges.
          </h2>
        </section>
      </Container>
    </main>
  );
}
