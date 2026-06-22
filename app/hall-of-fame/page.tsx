import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionTitle } from "@/components/ui/section-title";
import { prisma } from "@/lib/prisma";

export default async function HallOfFamePage() {
  const entries = await prisma.hallOfFameEntry.findMany({
    include: {
      user: {
        include: {
          _count: { select: { chronicles: true } },
        },
      },
    },
    orderBy: { inductedAt: "asc" },
  });

  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-16">
        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 p-8 shadow-premium md:p-12 lg:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_18%,rgba(217,180,111,0.28),transparent_26rem),radial-gradient(circle_at_82%_8%,rgba(255,138,107,0.18),transparent_24rem),linear-gradient(135deg,rgba(255,250,241,0.94),rgba(248,236,217,0.82),rgba(243,223,180,0.58))]" />
          <div className="max-w-4xl">
            <BadgePill>Musée vivant</BadgePill>
            <h1 className="mt-6 font-display text-6xl font-bold leading-[0.92] text-ink md:text-8xl">Hall of Fame</h1>
            <p className="mt-6 max-w-3xl text-xl leading-9 text-ink/70">
              Les Légendes de Team Grrr possèdent leur propre salle.
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/65">
              Un lieu prestigieux, baigné de lumière chaude et de doré champagne, pour visiter les héritages qui ont marqué durablement la Meute.
            </p>
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="Hall principal"
            title="Les portes des Légendes"
            description="Chaque carte représente une salle individuelle. On y entre comme dans un musée : pour découvrir une histoire, une voix et une trace conservée."
          />
          {entries.length === 0 ? (
            <div className="mt-9">
              <EmptyState title="Aucune salle ouverte" description="Le Hall of Fame attend la première Légende de Team Grrr." actionLabel="Découvrir les Chroniques" actionHref="/chroniques" />
            </div>
          ) : (
            <div className="mt-9 grid gap-7 md:grid-cols-2">
              {entries.map((entry) => (
                <Card key={entry.id} className="relative overflow-hidden bg-sand-50/55 p-0">
                  <div className="grid min-h-96 md:grid-cols-[0.82fr_1.18fr]">
                    <div className="flex items-end justify-center bg-[linear-gradient(180deg,#f3dfb4,#fffaf1)] p-6">
                      <div className="relative h-72 w-36 rounded-t-full border border-champagne/55 bg-gradient-to-b from-white/65 via-champagneLight/65 to-sand-100 shadow-premium">
                        <div className="absolute inset-x-8 top-10 h-2 rounded-full bg-champagne/55" />
                        <div className="absolute bottom-8 left-1/2 size-3 -translate-x-1/2 rounded-full bg-roseNeon/45" />
                      </div>
                    </div>
                    <div className="p-7">
                      <BadgePill>{entry.title}</BadgePill>
                      <h2 className="mt-5 font-display text-4xl font-bold text-ink">{entry.user.name ?? "Légende Team Grrr"}</h2>
                      <dl className="mt-6 space-y-4 text-sm">
                        <div>
                          <dt className="font-bold uppercase tracking-[0.2em] text-ink/45">Entrée au Hall of Fame</dt>
                          <dd className="mt-1 text-ink/70">{new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(entry.inductedAt)}</dd>
                        </div>
                        <div>
                          <dt className="font-bold uppercase tracking-[0.2em] text-ink/45">Chroniques conservées</dt>
                          <dd className="mt-1 text-ink/70">{entry.user._count.chronicles}</dd>
                        </div>
                      </dl>
                      <p className="mt-6 text-lg leading-8 text-ink/70">“{entry.quote}”</p>
                      <Button href={`/hall-of-fame/${entry.slug}`} className="mt-7">Entrer dans la salle</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </Container>
    </main>
  );
}
