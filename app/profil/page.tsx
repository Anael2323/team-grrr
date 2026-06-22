import Link from "next/link";
import { BadgePill } from "@/components/ui/badge-pill";
import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionTitle } from "@/components/ui/section-title";
import { StatPill } from "@/components/ui/stat-pill";

import { chroniques } from "@/data/chroniques";
import { members } from "@/data/members";
import { prisma } from "@/lib/prisma";
import { getRankLabel } from "@/lib/reputation";

const fallbackMember = members[0];
const chronicles = fallbackMember.chronicles.map((slug) => chroniques.find((chronicle) => chronicle.slug === slug)).filter((chronicle): chronicle is (typeof chroniques)[number] => Boolean(chronicle));
const tabs = ["Chroniques", "À propos", "Badges"];

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user?.id) {
    return (
      <main className="py-14 md:py-20">
        <Container>
          <EmptyState
            title="Connexion nécessaire"
            description="Connecte-toi pour afficher ton profil, tes Chroniques et tes badges Team Grrr."
            actionLabel="Se connecter"
            actionHref="/connexion"
          />
        </Container>
      </main>
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      chronicles: true,
      badges: { include: { badge: true } },
    },
  });

  if (!user) {
    return (
      <main className="py-14 md:py-20">
        <Container>
          <EmptyState
            title="Profil introuvable"
            description="Reconnecte-toi pour retrouver ton profil Team Grrr."
            actionLabel="Se connecter"
            actionHref="/connexion"
          />
        </Container>
      </main>
    );
  }

  const realBadges = user.badges.map((userBadge) => userBadge.badge.name);
  const visibleBadges = realBadges;
  const member = {
    ...fallbackMember,
    pseudo: user.name ?? user.email,
    rank: getRankLabel(user.rank),
    quote: user.bio ?? fallbackMember.quote,
    joinedAt: new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(user.createdAt),
    reputation: user.reputation,
    chronicleCount: user.chronicles.length,
    badgeCount: user.badges.length,
  };
  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-10">
        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/65 shadow-premium backdrop-blur">
          <div className="flex h-56 items-start justify-end bg-[radial-gradient(circle_at_18%_25%,rgba(255,95,162,0.18),transparent_18rem),radial-gradient(circle_at_80%_0%,rgba(255,138,107,0.28),transparent_24rem),linear-gradient(135deg,#fffaf1,#f3dfb4,#f4d7c7)] p-6">
            <span className="rounded-full bg-white/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-ink/60">Miami sunset</span>
          </div>
          <div className="px-7 pb-8 md:px-10">
            <div className="-mt-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-5 md:flex-row md:items-end">
                <div className="grid size-32 place-items-center rounded-[2rem] border-4 border-sand-50 bg-gradient-to-br from-champagneLight via-sand-50 to-apricot text-5xl font-display font-bold text-ink shadow-premium">
                  MS
                </div>
                <div className="pb-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="font-display text-5xl font-bold text-ink md:text-6xl">{member.pseudo}</h1>
                    <span className="rounded-full border border-palm/20 bg-palm/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-palm">
                      {member.onlineStatus}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold uppercase tracking-[0.24em] text-roseNeon">{member.rank}</p>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/70">“{member.quote}”</p>
                  <p className="mt-2 text-sm font-semibold text-ink/55">Date d’inscription : {member.joinedAt}</p>
                </div>
              </div>
              <div className="pb-2">
                <BadgePill>Profil membre</BadgePill>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <StatPill label="Réputation" value={member.reputation} />
          <StatPill label="Chroniques" value={member.chronicleCount} />
          <StatPill label="Badges" value={member.badgeCount} />
        </section>

        <section className="rounded-[2rem] border border-champagne/25 bg-sand-50/55 p-3 shadow-soft">
          <div className="grid gap-3 md:grid-cols-3">
            {tabs.map((tab, index) => (
              <div
                key={tab}
                className={`rounded-full px-5 py-3 text-center text-sm font-bold transition ${
                  index === 0 ? "bg-champagne text-ink shadow-glow" : "bg-white/40 text-ink/65"
                }`}
              >
                {tab}
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <section>
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <SectionTitle eyebrow="Chroniques" title={`Les récits de ${member.pseudo}`} />
                <Button href="/chroniques" variant="secondary">Voir toutes mes Chroniques</Button>
              </div>
              <div className="mt-7 grid gap-5">
                {chronicles.map((chronicle, index) => (
                  <Card key={chronicle.title} className="grid gap-5 p-5 md:grid-cols-[180px_1fr] md:items-center">
                    <div className="h-36 rounded-[1.5rem] bg-[radial-gradient(circle_at_25%_20%,rgba(255,95,162,0.16),transparent_9rem),linear-gradient(135deg,#fffaf1,#f3dfb4,#f4d7c7)] p-4">
                      <span className="rounded-full bg-white/50 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-ink/55">
                        Chronique 0{index + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-3xl font-bold leading-tight text-ink">{chronicle.title}</h3>
                      <p className="mt-3 text-sm font-semibold text-ink/60">
                        {chronicle.readTime} de lecture · {chronicle.reactions}
                      </p>
                      <Link href={chronicle.href} className="mt-5 inline-flex text-sm font-bold text-roseNeon transition hover:text-ink">
                        Lire la Chronique →
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-8">
            <Card>
              <SectionTitle eyebrow="À propos" title="Identité" />
              <dl className="mt-7 space-y-5 text-sm">
                <div>
                  <dt className="font-bold uppercase tracking-[0.2em] text-ink/45">Pseudo</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-ink">{member.pseudo}</dd>
                </div>
                <div>
                  <dt className="font-bold uppercase tracking-[0.2em] text-ink/45">Arrivée dans la Meute</dt>
                  <dd className="mt-1 text-ink/70">{member.joinedAt}</dd>
                </div>
                <div>
                  <dt className="font-bold uppercase tracking-[0.2em] text-ink/45">Citation</dt>
                  <dd className="mt-1 text-ink/70">“{member.quote}”</dd>
                </div>
              </dl>
              <p className="mt-6 leading-8 text-ink/70">{member.bio}</p>
              <Button href="/profil" className="mt-7">Modifier mon profil</Button>
            </Card>

            <Card>
              <div className="flex items-center justify-between gap-4">
                <SectionTitle eyebrow="Badges" title="Principaux" />
                <span className="text-xs font-bold text-ink/45">{Math.min(visibleBadges.length, 10)} / 10</span>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                {visibleBadges.slice(0, 10).map((badge) => (
                  <span key={badge} className="rounded-full border border-champagne/30 bg-sand-50/65 px-4 py-2 text-sm font-bold text-ink/75 shadow-glow">
                    {badge}
                  </span>
                ))}
              </div>
              <Link href="/badges" className="mt-7 inline-flex text-sm font-bold text-roseNeon transition hover:text-ink">
                Voir tous mes badges →
              </Link>
            </Card>
          </aside>
        </section>
      </Container>
    </main>
  );
}
