import Link from "next/link";
import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionTitle } from "@/components/ui/section-title";
import { nextReads } from "@/data/chroniques";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { publishComment, toggleReaction } from "./actions";

function getReadTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min`;
}

type ChroniclePageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ comment?: string; reaction?: string }>;
};

export default async function ChroniclePage({ params, searchParams }: ChroniclePageProps) {
  const { slug } = await params;
  const pageStatus = await searchParams;
  const commentStatus = pageStatus?.comment;
  const reactionStatus = pageStatus?.reaction;
  const session = await auth();
  const chronicle = await prisma.chronicle.findUnique({
    where: { slug },
    include: {
      author: true,
      comments: {
        include: { author: true },
        orderBy: { createdAt: "desc" },
      },
      reactions: true,
    },
  });

  if (!chronicle || !chronicle.published) {
    return (
      <main className="py-14 md:py-20">
        <Container>
          <EmptyState title="Chronique introuvable" description="Cette Chronique n’existe pas encore dans la base de données Team Grrr." actionLabel="Retour aux Chroniques" actionHref="/chroniques" />
        </Container>
      </main>
    );
  }

  const paragraphs = chronicle.content.split("\n\n").filter(Boolean);
  const reactionOptions = [
    { type: "LIKE", label: "J'aime", icon: "👍" },
    { type: "INSPIRING", label: "Inspirant", icon: "🔥" },
    { type: "MEMORABLE", label: "Mémorable", icon: "💎" },
    { type: "PACK_SPIRIT", label: "Esprit de Meute", icon: "🐺" },
  ];
  const currentUserReaction = session?.user ? chronicle.reactions.find((reaction) => reaction.userId === session.user.id) : null;

  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-12">
        <section className="overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 shadow-premium">
          <div className="h-80" style={{ background: chronicle.coverImage ?? "linear-gradient(135deg,#fffaf1,#f3dfb4,#f4d7c7)" }} />
          <div className="p-8 md:p-12 lg:p-14">
            <div className="flex flex-wrap gap-3">
              <BadgePill>{chronicle.category}</BadgePill>
              <span className="rounded-full bg-white/45 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-ink/55">
                {getReadTime(chronicle.content)}
              </span>
            </div>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-tight text-ink md:text-7xl">{chronicle.title}</h1>
            <p className="mt-5 text-sm font-semibold text-ink/60">
              Par {chronicle.author.name ?? "Membre Team Grrr"} · {new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(chronicle.createdAt)}
            </p>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <article className="space-y-8 rounded-[2.75rem] border border-champagne/25 bg-white/45 p-8 shadow-soft md:p-10">
            {paragraphs.map((paragraph, index) => (
              <div key={paragraph}>
                <p className={index === 0 ? "text-xl leading-9 text-ink/75" : "text-lg leading-9 text-ink/70"}>{paragraph}</p>
                {index === 1 ? (
                  <div className="mt-8 h-72 rounded-[2rem] bg-[radial-gradient(circle_at_30%_25%,rgba(255,95,162,0.12),transparent_14rem),linear-gradient(135deg,#fffaf1,#f3dfb4,#e2f2ff)]" />
                ) : null}
              </div>
            ))}

            <div className="h-56 rounded-[2rem] bg-[linear-gradient(135deg,#ffffff,#f8ecd9,#f4d7c7)]" />

            <div className="rounded-[2rem] border border-champagne/25 bg-sand-50/55 p-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.24em] text-roseNeon">Réactions</p>
                  <p className="mt-3 font-display text-3xl font-bold text-ink">{chronicle.reactions.length} réaction{chronicle.reactions.length > 1 ? "s" : ""}</p>
                </div>
                {reactionStatus === "session" ? (
                  <span className="rounded-full bg-white/60 px-4 py-2 text-xs font-bold text-ink/60">Connexion nécessaire</span>
                ) : null}
              </div>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {reactionOptions.map((reaction) => {
                  const count = chronicle.reactions.filter((item) => item.type === reaction.type).length;
                  const isActive = currentUserReaction?.type === reaction.type;

                  return (
                    <form key={reaction.type} action={toggleReaction}>
                      <input type="hidden" name="slug" value={slug} />
                      <input type="hidden" name="type" value={reaction.type} />
                      <button
                        type="submit"
                        className={`w-full rounded-[1.5rem] border px-4 py-3 text-left font-bold transition ${
                          isActive
                            ? "border-roseNeon/35 bg-roseNeon/10 text-ink shadow-glow"
                            : "border-champagne/25 bg-white/55 text-ink/70 hover:border-roseNeon/35 hover:text-ink"
                        }`}
                      >
                        <span className="mr-2">{reaction.icon}</span>
                        {reaction.label}
                        <span className="float-right text-ink/45">{count}</span>
                      </button>
                    </form>
                  );
                })}
              </div>
              {!session?.user ? (
                <p className="mt-4 text-sm font-semibold text-ink/55">Connecte-toi pour réagir à cette Chronique.</p>
              ) : null}
            </div>

            <div className="rounded-[2rem] border border-champagne/25 bg-white/55 p-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <p className="text-sm font-bold uppercase tracking-[0.24em] text-ink/50">Commentaires ouverts</p>
                <span className="text-sm font-semibold text-ink/55">{chronicle.comments.length} commentaire{chronicle.comments.length > 1 ? "s" : ""}</span>
              </div>

              <div className="mt-5 space-y-4">
                {chronicle.comments.length > 0 ? (
                  chronicle.comments.map((comment) => (
                    <div key={comment.id} className="rounded-[1.5rem] bg-sand-50/65 p-4">
                      <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                        <p className="font-bold text-ink">{comment.author.name ?? "Membre Team Grrr"}</p>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">
                          {new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(comment.createdAt)}
                        </p>
                      </div>
                      <p className="mt-2 leading-7 text-ink/70">{comment.content}</p>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[1.5rem] bg-sand-50/65 p-4">
                    <p className="font-bold text-ink">La Meute</p>
                    <p className="mt-2 leading-7 text-ink/70">Les commentaires sont prêts à accueillir les échanges autour de cette Chronique.</p>
                  </div>
                )}
              </div>

              <div className="mt-6 rounded-[1.75rem] border border-champagne/25 bg-sand-50/60 p-5">
                {session?.user ? (
                  <form action={publishComment} className="space-y-4">
                    <input type="hidden" name="slug" value={slug} />
                    <label className="block">
                      <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Ajouter un commentaire</span>
                      <textarea
                        name="content"
                        required
                        rows={4}
                        placeholder="Écris une réaction simple, utile ou encourageante."
                        className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-white/65 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45"
                      />
                    </label>
                    {commentStatus === "validation" ? (
                      <p className="text-sm font-bold text-roseNeon">Le commentaire ne peut pas être vide.</p>
                    ) : null}
                    {commentStatus === "published" ? (
                      <p className="text-sm font-bold text-palm">Commentaire publié.</p>
                    ) : null}
                    <Button type="submit">Publier le commentaire</Button>
                  </form>
                ) : (
                  <div className="rounded-[1.5rem] bg-white/55 p-4">
                    <p className="font-display text-2xl font-bold text-ink">Connecte-toi pour commenter.</p>
                    <p className="mt-2 leading-7 text-ink/70">Les commentaires restent ouverts à chaque membre connecté de la Meute.</p>
                    <Button href="/connexion" variant="secondary" className="mt-5">Se connecter</Button>
                  </div>
                )}
              </div>
            </div>
          </article>

          <aside className="space-y-8">
            <Card>
              <BadgePill>Auteur</BadgePill>
              <h2 className="mt-5 font-display text-3xl font-bold text-ink">{chronicle.author.name ?? "Membre Team Grrr"}</h2>
              <p className="mt-4 leading-8 text-ink/70">{chronicle.author.bio ?? "Un membre de Team Grrr qui écrit à sa façon."}</p>
              <Button href="/profil" variant="secondary" className="mt-6">Voir le profil</Button>
            </Card>

            <Card>
              <SectionTitle eyebrow="À lire ensuite" title="Autres Chroniques" />
              <div className="mt-6 space-y-4">
                {nextReads.map((title) => (
                  <Link key={title} href="/chroniques" className="block rounded-[1.5rem] border border-champagne/20 bg-sand-50/55 p-4 font-semibold text-ink/75 transition hover:border-roseNeon/40 hover:text-roseNeon">
                    {title}
                  </Link>
                ))}
              </div>
            </Card>
          </aside>
        </section>
      </Container>
    </main>
  );
}
