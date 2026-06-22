import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

import { EmptyState } from "@/components/ui/empty-state";
import { prisma } from "@/lib/prisma";

export default async function LegendRoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = await prisma.hallOfFameEntry.findUnique({
    where: { slug },
    include: {
      user: {
        include: {
          chronicles: {
            where: { published: true },
            orderBy: { createdAt: "asc" },
            take: 4,
          },
          badges: { include: { badge: true } },
        },
      },
    },
  });

  if (!entry) {
    return (
      <main className="py-14 md:py-20">
        <Container>
          <EmptyState title="Salle introuvable" description="Cette salle n’existe pas encore dans le Hall of Fame Team Grrr." actionLabel="Retour au Hall" actionHref="/hall-of-fame" />
        </Container>
      </main>
    );
  }

  const legendName = entry.user.name ?? "Légende Team Grrr";
  const majorBadges = entry.user.badges.map((userBadge) => userBadge.badge.name).slice(0, 8);

  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-12">
        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 shadow-premium">
          <div className="flex h-64 items-start justify-between bg-[radial-gradient(circle_at_18%_22%,rgba(217,180,111,0.32),transparent_24rem),radial-gradient(circle_at_80%_0%,rgba(255,138,107,0.18),transparent_24rem),linear-gradient(135deg,#fffaf1,#f8ecd9,#f3dfb4)] p-7">
            <BadgePill>{entry.title}</BadgePill>
            <span className="rounded-full bg-white/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-ink/60">Musée premium</span>
          </div>
          <div className="grid gap-8 px-7 pb-9 md:grid-cols-[220px_1fr] md:px-10">
            <div className="-mt-24 h-64 rounded-[2rem] border-4 border-sand-50 bg-gradient-to-br from-white via-champagneLight/70 to-apricot shadow-premium" />
            <div className="pt-2 md:pt-8">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-roseNeon">Entrée au Hall of Fame · {new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(entry.inductedAt)}</p>
              <h1 className="mt-3 font-display text-6xl font-bold text-ink md:text-7xl">{legendName}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/70">{entry.story}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <Card>
              <SectionTitle eyebrow="Histoire" title="Une Légende de la Meute" />
              <p className="mt-6 text-lg leading-9 text-ink/70">{entry.story}</p>
            </Card>

            <Card>
              <SectionTitle eyebrow="Chroniques fondatrices" title="Les récits conservés" />
              <div className="mt-7 grid gap-4">
                {entry.user.chronicles.length > 0 ? (
                  entry.user.chronicles.map((chronicle) => (
                    <div key={chronicle.id} className="rounded-[1.5rem] border border-champagne/25 bg-sand-50/60 p-5 shadow-soft">
                      <p className="font-display text-2xl font-bold text-ink">{chronicle.title}</p>
                      <p className="mt-2 text-sm font-semibold text-ink/55">{chronicle.category}</p>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[1.5rem] border border-champagne/25 bg-sand-50/60 p-5 shadow-soft">
                    <p className="font-display text-2xl font-bold text-ink">Les Chroniques importantes seront conservées ici.</p>
                  </div>
                )}
              </div>
            </Card>
          </div>

          <aside className="space-y-8">
            <Card>
              <SectionTitle eyebrow="Badges majeurs" title="Distinctions" />
              <div className="mt-7 flex flex-wrap gap-3">
                {majorBadges.length > 0 ? (
                  majorBadges.map((badge) => (
                    <span key={badge} className="rounded-full border border-champagne/30 bg-sand-50/65 px-4 py-2 text-sm font-bold text-ink/75 shadow-glow">
                      {badge}
                    </span>
                  ))
                ) : (
                  <span className="rounded-full border border-champagne/30 bg-sand-50/65 px-4 py-2 text-sm font-bold text-ink/75 shadow-glow">
                    Légende
                  </span>
                )}
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-sand-50/75 via-white/45 to-champagneLight/35">
              <SectionTitle eyebrow="Message" title="À la communauté" />
              <p className="mt-6 text-lg leading-9 text-ink/70">“{entry.quote}”</p>
              <Button href="/hall-of-fame" variant="secondary" className="mt-7">Retour au Hall</Button>
            </Card>
          </aside>
        </section>
      </Container>
    </main>
  );
}
