import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionTitle } from "@/components/ui/section-title";
import { prisma } from "@/lib/prisma";

export default async function CristalesPage() {
  const crystals = await prisma.crystal.findMany({
    orderBy: { awardedAt: "asc" },
  });

  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-16">
        <section className="relative overflow-hidden rounded-[3rem] border border-white/80 bg-white/70 p-8 shadow-premium md:p-12 lg:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(226,242,255,0.78),transparent_28rem),radial-gradient(circle_at_80%_8%,rgba(217,180,111,0.24),transparent_28rem),linear-gradient(135deg,rgba(255,255,255,0.96),rgba(255,250,241,0.88),rgba(248,236,217,0.68))]" />
          <div className="max-w-4xl">
            <BadgePill>Sanctuaire</BadgePill>
            <h1 className="mt-6 font-display text-6xl font-bold leading-[0.92] text-ink md:text-8xl">Chambre des Cristales</h1>
            <p className="mt-7 max-w-3xl whitespace-pre-line text-xl leading-9 text-ink/70">
              {"Certaines histoires marquent une communauté.\nD'autres deviennent éternelles."}
            </p>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[3.25rem] border border-white/80 bg-white/55 px-6 py-14 shadow-premium md:px-10 md:py-20">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(255,255,255,0.92),rgba(248,236,217,0.42)),radial-gradient(circle_at_50%_0%,rgba(226,242,255,0.72),transparent_34rem)]" />
          <div className="mx-auto max-w-4xl text-center">
            <SectionTitle
              eyebrow="Salle sacrée"
              title="Les reliques suspendues"
              description="Dans ce sanctuaire calme, les Cristales flottent comme des fragments de mémoire. Chaque relique conserve une histoire devenue rare."
            />
          </div>

          {crystals.length === 0 ? (
            <div className="mt-14">
              <EmptyState title="Aucune Cristale exposée" description="Le sanctuaire reste silencieux jusqu’à ce qu’une Cristale soit conservée dans l’histoire de Team Grrr." actionLabel="Retour à l’accueil" actionHref="/" />
            </div>
          ) : (
            <div className="mt-14 grid gap-10 lg:grid-cols-3">
              {crystals.map((crystal) => (
                <div key={crystal.id} className="relative flex min-h-[520px] flex-col items-center justify-between rounded-[2.75rem] border border-white/80 bg-white/35 p-8 text-center shadow-soft backdrop-blur-md">
                  <div className="absolute inset-x-1/2 top-0 h-20 w-px -translate-x-1/2 bg-gradient-to-b from-champagne/70 to-transparent" />
                  <div className="mt-8 h-56 w-32 rotate-45 rounded-[2rem] border border-champagne/40 bg-gradient-to-br from-white via-sky-100 to-champagneLight/60 shadow-glow" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-roseNeon">{new Intl.DateTimeFormat("fr-FR", { year: "numeric" }).format(crystal.awardedAt)}</p>
                    <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-ink">{crystal.title}</h2>
                    <p className="mt-5 leading-8 text-ink/70">{crystal.symbolicPhrase}</p>
                  </div>
                  <Button href={`/cristales/${crystal.slug}`} variant="secondary" className="mt-8">Découvrir</Button>
                </div>
              ))}
            </div>
          )}
        </section>
      </Container>
    </main>
  );
}
