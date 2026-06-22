import Link from "next/link";
import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionTitle } from "@/components/ui/section-title";
import { chronicleFilters } from "@/data/chroniques";
import { prisma } from "@/lib/prisma";

function getReadTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min`;
}

export default async function ChroniclesPage() {
  const chroniques = await prisma.chronicle.findMany({
    where: { published: true },
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-12">
        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 p-8 shadow-premium md:p-12 lg:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(255,95,162,0.13),transparent_24rem),radial-gradient(circle_at_82%_0%,rgba(255,138,107,0.22),transparent_28rem),linear-gradient(135deg,rgba(255,250,241,0.92),rgba(248,236,217,0.78),rgba(244,215,199,0.56))]" />
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <BadgePill>Cœur vivant</BadgePill>
              <h1 className="mt-6 font-display text-6xl font-bold leading-[0.92] text-ink md:text-8xl">Chroniques</h1>
              <p className="mt-6 max-w-3xl text-xl leading-9 text-ink/70">Chaque membre écrit son histoire à sa façon.</p>
            </div>
            <Button href="/chroniques/nouvelle">Écrire une Chronique</Button>
          </div>
        </section>

        <section className="flex flex-wrap gap-3 rounded-[2rem] border border-champagne/25 bg-sand-50/55 p-4 shadow-soft">
          {chronicleFilters.map((filter, index) => (
            <span
              key={filter}
              className={`rounded-full px-5 py-3 text-sm font-bold ${
                index === 0 ? "bg-champagne text-ink shadow-glow" : "bg-white/45 text-ink/65"
              }`}
            >
              {filter}
            </span>
          ))}
        </section>

        <section>
          <SectionTitle
            eyebrow="Dernières publications"
            title="Les Chroniques de la Meute"
            description="Des textes libres, des images, des idées et des étapes de parcours publiés sans détour par les membres."
          />
          {chroniques.length === 0 ? (
            <div className="mt-8">
              <EmptyState title="Aucune Chronique publiée" description="Lance les migrations Prisma puis le seed pour afficher les premières Chroniques de Team Grrr." actionLabel="Écrire une Chronique" actionHref="/chroniques/nouvelle" />
            </div>
          ) : (
            <div className="mt-8 grid gap-7 md:grid-cols-2">
              {chroniques.map((chronicle, index) => (
                <Card key={chronicle.id} className="overflow-hidden p-0">
                  <div className="h-56 p-6" style={{ background: chronicle.coverImage ?? "linear-gradient(135deg,#fffaf1,#f3dfb4,#f4d7c7)" }}>
                    <span className="rounded-full bg-white/55 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-ink/55">
                      Chronique 0{index + 1}
                    </span>
                  </div>
                  <div className="p-7">
                    <div className="flex flex-wrap gap-3">
                      <BadgePill>{chronicle.category}</BadgePill>
                      <span className="rounded-full bg-sand-50/70 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-ink/55">
                        {getReadTime(chronicle.content)}
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-ink">{chronicle.title}</h2>
                    <p className="mt-3 text-sm font-semibold text-ink/60">Par {chronicle.author.name ?? "Membre Team Grrr"}</p>
                    <p className="mt-5 text-sm font-semibold text-ink/55">
                      Publication ouverte · Commentaires ouverts
                    </p>
                    <Link href={`/chroniques/${chronicle.slug}`} className="mt-6 inline-flex text-sm font-bold text-roseNeon transition hover:text-ink">
                      Lire la Chronique →
                    </Link>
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
