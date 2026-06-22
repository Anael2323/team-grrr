import Link from "next/link";
import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { StatPill } from "@/components/ui/stat-pill";
import { chroniques } from "@/data/chroniques";
import { collections, founderBanners } from "@/data/collections";
import { legends } from "@/data/legends";

const recentChronicles = chroniques.slice(0, 3);
const legendRooms = legends.slice(0, 3).map((legend) => legend.room);

export default function HomePage() {
  return (
    <main className="overflow-hidden pb-24">
      <section className="relative py-16 md:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/65 p-8 shadow-premium backdrop-blur md:p-12 lg:p-16">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_22%,rgba(255,95,162,0.16),transparent_24rem),radial-gradient(circle_at_82%_4%,rgba(255,138,107,0.30),transparent_30rem),radial-gradient(circle_at_52%_105%,rgba(217,180,111,0.30),transparent_30rem),linear-gradient(135deg,rgba(255,250,241,0.88),rgba(248,236,217,0.76),rgba(244,215,199,0.68))]" />
            <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              <div>
                <BadgePill>Miami sunset · communauté premium</BadgePill>
                <h1 className="mt-6 font-display text-6xl font-bold leading-[0.9] text-ink md:text-8xl">
                  Écris ton histoire.
                </h1>
                <div className="mt-6 space-y-2 font-display text-4xl font-semibold leading-tight text-ink/80 md:text-6xl">
                  <p>Laisse ton héritage.</p>
                  <p className="text-roseNeon">Rejoins la Meute.</p>
                </div>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/70">
                  Team Grrr rassemble des profils, des Chroniques et des symboles durables dans un univers lumineux :
                  beige premium, doré champagne et rose néon discret.
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                  <Button href="/inscription">Rejoindre la Meute</Button>
                  <Button href="/chroniques" variant="secondary">Découvrir les Chroniques</Button>
                </div>
              </div>
              <div className="rounded-[2.5rem] border border-champagne/30 bg-white/35 p-6 shadow-soft backdrop-blur">
                <div className="rounded-[2rem] bg-gradient-to-br from-sand-100 via-apricot/70 to-coralSun/25 p-7">
                  <p className="text-sm font-bold uppercase tracking-[0.32em] text-palm">Symbole discret</p>
                  <p className="mt-10 font-display text-8xl text-ink/80">ᗯ</p>
                  <p className="mt-8 text-lg leading-8 text-ink/70">
                    Le loup reste une signature subtile. La vraie scène appartient aux histoires et aux héritages.
                  </p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    <StatPill label="Rang" value="Recrue" />
                    <StatPill label="Aura" value="Or" />
                    <StatPill label="Style" value="Sunset" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="space-y-20">
        <section>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              eyebrow="Chroniques"
              title="Histoires récentes"
              description="Trois premiers aperçus pour installer le rythme éditorial de la Meute."
            />
            <Button href="/chroniques" variant="secondary">Voir les Chroniques</Button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {recentChronicles.map((chronicle, index) => (
              <Card key={chronicle.title} className="overflow-hidden p-0">
                <div className="h-44 bg-[radial-gradient(circle_at_25%_20%,rgba(255,95,162,0.16),transparent_10rem),linear-gradient(135deg,#fffaf1,#f3dfb4,#f4d7c7)] p-5">
                  <span className="inline-flex rounded-full bg-white/50 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-ink/65">
                    Chronique 0{index + 1}
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-3xl font-bold leading-tight text-ink">{chronicle.title}</h3>
                  <p className="mt-4 text-sm font-semibold text-ink/60">
                    Par {chronicle.author} · {chronicle.readTime} de lecture
                  </p>
                  <Link href={chronicle.href} className="mt-6 inline-flex text-sm font-bold text-roseNeon transition hover:text-ink">
                    Lire l’aperçu →
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SectionTitle
            eyebrow="Hall of Fame"
            title="Un musée pour les Légendes"
            description="Les Légendes de Team Grrr possèdent leur propre salle. Ici, pas de tableau de scores : chaque porte ouvre sur un parcours, une trace et un héritage."
          />
          <Card className="bg-sand-50/55">
            <div className="grid gap-4 sm:grid-cols-3">
              {legendRooms.map((room) => (
                <div key={room} className="rounded-[1.75rem] border border-champagne/35 bg-white/45 p-5 text-center shadow-glow">
                  <div className="mx-auto h-28 w-16 rounded-t-full border border-champagne/50 bg-gradient-to-b from-champagneLight/70 to-sand-100" />
                  <p className="mt-4 font-display text-xl font-bold text-ink">{room}</p>
                </div>
              ))}
            </div>
            <Button href="/hall-of-fame" className="mt-7">Entrer au musée</Button>
          </Card>
        </section>

        <section className="rounded-[2.75rem] border border-champagne/25 bg-gradient-to-br from-white/75 via-sand-50/70 to-sky-100/55 p-8 shadow-premium md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <SectionTitle
              eyebrow="Cristales"
              title="Chambre des Cristales"
              description="La Cristale récompense les membres dont l’impact a marqué durablement la communauté. Un sanctuaire clair, rare et doré pour les traces les plus précieuses."
            />
            <div className="rounded-[2rem] border border-white/80 bg-white/50 p-8 text-center shadow-soft">
              <div className="mx-auto h-32 w-24 rotate-45 rounded-[1.5rem] border border-champagne/50 bg-gradient-to-br from-white via-sky-100 to-champagneLight/70 shadow-glow" />
              <Button href="/cristales" variant="secondary" className="mt-9">Visiter le sanctuaire</Button>
            </div>
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="Concours fondateur"
            title="Bannières Fondatrices"
            description="Créées par la communauté, conservées dans l’histoire de Team Grrr. Quatre bannières poseront les premiers repères visuels de la Meute."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {founderBanners.map((banner) => (
              <div key={banner} className="rounded-[2rem] border border-champagne/25 bg-gradient-to-br from-sand-50 via-champagneLight/45 to-apricot/60 p-6 shadow-soft">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink/55">Bannière</p>
                <p className="mt-10 font-display text-3xl font-bold text-ink">{banner}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              eyebrow="Collections"
              title="Des pièces premium, pas un catalogue"
              description="La boutique s’exprime comme des collections d’appartenance, pensées pour raconter un moment de l’histoire Team Grrr."
            />
            <Button href="/boutique" variant="secondary">Explorer la boutique</Button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {collections.map((collection) => (
              <Card key={collection.title} className="min-h-64 bg-gradient-to-br from-white/45 via-sand-50/55 to-champagneLight/35">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-roseNeon">Collection</p>
                <h3 className="mt-8 font-display text-5xl font-bold text-ink">{collection.title}</h3>
                <p className="mt-5 max-w-xl leading-8 text-ink/70">{collection.description}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="rounded-[2.75rem] border border-champagne/30 bg-sand-50/55 p-8 shadow-premium md:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <BadgePill>Constitution</BadgePill>
              <h2 className="mt-4 font-display text-4xl font-bold text-ink md:text-5xl">Les phrases fondatrices</h2>
              <Button href="/constitution" className="mt-8">Lire la Constitution</Button>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {["Écris ton histoire.", "Les histoires restent.", "La Meute avant tout."].map((line) => (
                <div key={line} className="rounded-[2rem] border border-champagne/25 bg-white/40 p-6 shadow-soft">
                  <p className="font-display text-3xl font-bold leading-tight text-ink">{line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
