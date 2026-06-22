import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

import { EmptyState } from "@/components/ui/empty-state";
import { prisma } from "@/lib/prisma";

export default async function CrystalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const crystal = await prisma.crystal.findUnique({
    where: { slug },
    include: {
      user: {
        include: {
          chronicles: {
            where: { published: true },
            orderBy: { createdAt: "asc" },
            take: 4,
          },
        },
      },
    },
  });

  if (!crystal) {
    return (
      <main className="py-14 md:py-20">
        <Container>
          <EmptyState title="Cristale introuvable" description="Cette Cristale n’existe pas encore dans le sanctuaire Team Grrr." actionLabel="Retour à la Chambre" actionHref="/cristales" />
        </Container>
      </main>
    );
  }

  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-14">
        <section className="relative overflow-hidden rounded-[3.25rem] border border-white/80 bg-white/65 p-8 shadow-premium md:p-12 lg:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(226,242,255,0.82),transparent_28rem),radial-gradient(circle_at_82%_10%,rgba(217,180,111,0.24),transparent_28rem),linear-gradient(135deg,rgba(255,255,255,0.96),rgba(255,250,241,0.88),rgba(248,236,217,0.58))]" />
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
            <div className="flex justify-center py-10">
              <div className="h-80 w-44 rotate-45 rounded-[2.5rem] border border-champagne/45 bg-gradient-to-br from-white via-sky-100 to-champagneLight/70 shadow-premium" />
            </div>
            <div>
              <BadgePill>Relique · {new Intl.DateTimeFormat("fr-FR", { year: "numeric" }).format(crystal.awardedAt)}</BadgePill>
              <h1 className="mt-6 font-display text-6xl font-bold leading-[0.95] text-ink md:text-7xl">{crystal.title}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-9 text-ink/70">{crystal.story}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <div className="rounded-[2.5rem] border border-white/80 bg-white/55 p-8 shadow-soft">
              <SectionTitle eyebrow="Histoire" title="La lumière conservée" />
              <p className="mt-6 text-lg leading-9 text-ink/70">{crystal.story}</p>
            </div>
            <div className="rounded-[2.5rem] border border-white/80 bg-sand-50/60 p-8 shadow-soft">
              <SectionTitle eyebrow="Obtention" title="Pourquoi la Cristale existe" />
              <p className="mt-6 text-lg leading-9 text-ink/70">{crystal.reason}</p>
            </div>
            <div className="rounded-[2.5rem] border border-white/80 bg-white/55 p-8 shadow-soft">
              <SectionTitle eyebrow="Héritage" title="Ce qui reste à Team Grrr" />
              <p className="mt-6 text-lg leading-9 text-ink/70">{crystal.legacy}</p>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-[2.5rem] border border-white/80 bg-gradient-to-br from-white/70 via-sky-100/45 to-champagneLight/35 p-8 shadow-soft">
              <SectionTitle eyebrow="Chroniques majeures" title="Textes conservés" />
              <div className="mt-7 grid gap-4">
                {crystal.user.chronicles.length > 0 ? (
                  crystal.user.chronicles.map((chronicle) => (
                    <div key={chronicle.id} className="rounded-[1.5rem] border border-champagne/20 bg-white/55 p-5">
                      <p className="font-display text-2xl font-bold text-ink">{chronicle.title}</p>
                      <p className="mt-2 text-sm font-semibold text-ink/55">{chronicle.category}</p>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[1.5rem] border border-champagne/20 bg-white/55 p-5">
                    <p className="font-display text-2xl font-bold text-ink">Les Chroniques majeures seront conservées ici.</p>
                  </div>
                )}
              </div>
            </div>
            <div className="rounded-[2.5rem] border border-white/80 bg-white/60 p-8 shadow-soft">
              <SectionTitle eyebrow="Message conservé" title="Dans le sanctuaire" />
              <p className="mt-6 text-lg leading-9 text-ink/70">“{crystal.message}”</p>
              <Button href="/cristales" variant="secondary" className="mt-8">Retour à la Chambre</Button>
            </div>
          </aside>
        </section>
      </Container>
    </main>
  );
}
