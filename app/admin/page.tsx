import { auth } from "@/auth";
import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionTitle } from "@/components/ui/section-title";
import { prisma } from "@/lib/prisma";
import { ADMIN_EMAILS } from "@/lib/site";
import { getRankLabel } from "@/lib/reputation";
import { createCrystal, deleteChronicle, deleteComment } from "./actions";

type AdminPageProps = {
  searchParams?: Promise<{ status?: string; denied?: string }>;
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const session = await auth();
  const email = session?.user?.email?.toLowerCase();
  const isAdmin = Boolean(email && ADMIN_EMAILS.includes(email));
  const status = (await searchParams)?.status;

  if (!session?.user) {
    return (
      <main className="py-14 md:py-20">
        <Container>
          <EmptyState title="Connexion nécessaire" description="Connecte-toi avec un compte administrateur Team Grrr pour accéder au dashboard." actionLabel="Se connecter" actionHref="/connexion" />
        </Container>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="py-14 md:py-20">
        <Container>
          <EmptyState title="Accès refusé" description="Ce dashboard est réservé au fondateur et aux emails administrateurs configurés." actionLabel="Retour à l’accueil" actionHref="/" />
        </Container>
      </main>
    );
  }

  const [users, chronicles, comments, crystals] = await Promise.all([
    prisma.user.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.chronicle.findMany({ include: { author: true }, orderBy: { createdAt: "desc" } }),
    prisma.comment.findMany({ include: { author: true }, orderBy: { createdAt: "desc" } }),
    prisma.crystal.findMany({ include: { user: true }, orderBy: { awardedAt: "desc" } }),
  ]);

  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-12">
        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 p-8 shadow-premium md:p-12 lg:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(255,95,162,0.12),transparent_24rem),radial-gradient(circle_at_82%_0%,rgba(255,138,107,0.18),transparent_26rem),linear-gradient(135deg,rgba(255,250,241,0.94),rgba(248,236,217,0.82),rgba(243,223,180,0.58))]" />
          <BadgePill>Espace privé</BadgePill>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-tight text-ink md:text-7xl">Dashboard Administrateur</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/70">
            Les outils minimums pour gérer Team Grrr sans transformer le site en interface complexe.
          </p>
          {status ? (
            <p className="mt-6 rounded-full border border-champagne/25 bg-white/50 px-5 py-3 text-sm font-bold text-ink/65">Action enregistrée : {status}</p>
          ) : null}
        </section>

        <section className="grid gap-8 xl:grid-cols-2">
          <Card>
            <SectionTitle eyebrow="Utilisateurs" title="Membres" />
            <div className="mt-7 space-y-4">
              {users.map((user) => (
                <div key={user.id} className="rounded-[1.5rem] border border-champagne/20 bg-sand-50/60 p-5">
                  <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-display text-2xl font-bold text-ink">{user.name ?? "Membre Team Grrr"}</p>
                      <p className="mt-1 text-sm font-semibold text-ink/55">{user.email}</p>
                    </div>
                    <BadgePill>{getRankLabel(user.rank)}</BadgePill>
                  </div>
                  <div className="mt-4 grid gap-3 text-sm text-ink/65 md:grid-cols-2">
                    <p><span className="font-bold text-ink/45">Réputation :</span> {user.reputation}</p>
                    <p><span className="font-bold text-ink/45">Inscription :</span> {formatDate(user.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionTitle eyebrow="Chroniques" title="Publications" />
            <div className="mt-7 space-y-4">
              {chronicles.map((chronicle) => (
                <div key={chronicle.id} className="rounded-[1.5rem] border border-champagne/20 bg-sand-50/60 p-5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-display text-2xl font-bold text-ink">{chronicle.title}</p>
                      <p className="mt-1 text-sm font-semibold text-ink/55">{chronicle.author.name ?? "Membre Team Grrr"} · {formatDate(chronicle.createdAt)}</p>
                    </div>
                    <form action={deleteChronicle}>
                      <input type="hidden" name="chronicleId" value={chronicle.id} />
                      <Button type="submit" variant="secondary">Supprimer</Button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-8 xl:grid-cols-2">
          <Card>
            <SectionTitle eyebrow="Commentaires" title="Échanges" />
            <div className="mt-7 space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="rounded-[1.5rem] border border-champagne/20 bg-sand-50/60 p-5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-bold text-ink">{comment.author.name ?? "Membre Team Grrr"}</p>
                      <p className="mt-2 leading-7 text-ink/70">{comment.content}</p>
                      <p className="mt-2 text-sm font-semibold text-ink/45">{formatDate(comment.createdAt)}</p>
                    </div>
                    <form action={deleteComment}>
                      <input type="hidden" name="commentId" value={comment.id} />
                      <Button type="submit" variant="secondary">Supprimer</Button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionTitle eyebrow="Cristales" title="Sanctuaire" />
            <div className="mt-7 space-y-4">
              {crystals.map((crystal) => (
                <div key={crystal.id} className="rounded-[1.5rem] border border-champagne/20 bg-sand-50/60 p-5">
                  <p className="font-display text-2xl font-bold text-ink">{crystal.title}</p>
                  <p className="mt-1 text-sm font-semibold text-ink/55">{crystal.user.name ?? "Membre Team Grrr"}</p>
                </div>
              ))}
            </div>

            <form action={createCrystal} className="mt-8 space-y-5 rounded-[2rem] border border-champagne/25 bg-sand-50/60 p-6">
              <SectionTitle eyebrow="Créer une Cristale" title="Nouvelle relique" />
              <label className="block">
                <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Utilisateur</span>
                <select name="userId" required className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-white/65 px-5 py-4 text-ink outline-none transition focus:border-roseNeon/45">
                  <option value="">Choisir un membre</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>{user.name ?? user.email}</option>
                  ))}
                </select>
              </label>
              {[
                ["title", "Titre"],
                ["symbolicPhrase", "Phrase symbolique"],
                ["story", "Histoire"],
                ["reason", "Raison"],
                ["legacy", "Héritage"],
                ["message", "Message"],
              ].map(([name, label]) => (
                <label key={name} className="block">
                  <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">{label}</span>
                  <textarea name={name} required rows={name === "title" ? 2 : 4} className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-white/65 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45" />
                </label>
              ))}
              <Button type="submit">Créer une Cristale</Button>
            </form>
          </Card>
        </section>
      </Container>
    </main>
  );
}
