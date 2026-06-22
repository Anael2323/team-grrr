import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { auth } from "@/auth";
import { SectionTitle } from "@/components/ui/section-title";
import { chronicleFilters } from "@/data/chroniques";
import { publishChronicle } from "./actions";

const categories = chronicleFilters.filter((category) => category !== "Toutes");

export default async function NewChroniclePage({ searchParams }: { searchParams?: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const session = await auth();
  const error = params?.error;

  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-10">
        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 p-8 shadow-premium md:p-12">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(255,95,162,0.12),transparent_24rem),radial-gradient(circle_at_82%_0%,rgba(255,138,107,0.22),transparent_26rem),linear-gradient(135deg,rgba(255,250,241,0.94),rgba(248,236,217,0.78),rgba(244,215,199,0.52))]" />
          <BadgePill>Nouvelle Chronique</BadgePill>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-tight text-ink md:text-7xl">Écrire une Chronique</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/70">
            Publication immédiate, commentaires toujours ouverts, sans validation préalable. Écris librement, ajoute une image, puis publie quand tu es prêt.
          </p>
        </section>

        {!session?.user ? (
          <EmptyState
            title="Connexion nécessaire"
            description="Connecte-toi pour publier une Chronique avec ton propre profil Team Grrr."
            actionLabel="Se connecter"
            actionHref="/connexion"
          />
        ) : error === "no-author" ? (
          <EmptyState
            title="Profil introuvable"
            description="Ta session existe, mais le profil associé est introuvable. Reconnecte-toi avant de publier."
            actionLabel="Retour à la connexion"
            actionHref="/connexion"
          />
        ) : (
          <section className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <form action={publishChronicle} className="space-y-7 rounded-[2.75rem] border border-champagne/25 bg-white/45 p-8 shadow-soft md:p-10">
              {error === "validation" ? (
                <div className="rounded-[1.5rem] border border-roseNeon/25 bg-roseNeon/[0.08] p-4 text-sm font-bold text-roseNeon">
                  Le titre, la catégorie et le contenu sont obligatoires.
                </div>
              ) : null}

              <label className="block">
                <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Titre</span>
                <input
                  name="title"
                  type="text"
                  required
                  placeholder="Donne un titre clair à ta Chronique"
                  className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-sand-50/70 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45"
                />
              </label>

              <label className="block">
                <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Catégorie</span>
                <select name="category" required className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-sand-50/70 px-5 py-4 text-ink outline-none transition focus:border-roseNeon/45">
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Image de couverture</span>
                <div className="mt-3 rounded-[2rem] border border-dashed border-champagne/45 bg-[linear-gradient(135deg,#fffaf1,#f3dfb4,#f4d7c7)] p-8 text-center">
                  <p className="font-display text-3xl font-bold text-ink">Ajouter une image de couverture</p>
                  <p className="mt-2 text-sm text-ink/60">Colle une URL ou un dégradé CSS pour préparer le futur upload.</p>
                  <input
                    name="coverImage"
                    type="text"
                    placeholder="https://... ou linear-gradient(...)"
                    className="mt-5 w-full rounded-[1.5rem] border border-champagne/25 bg-white/60 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45"
                  />
                </div>
              </label>

              <label className="block">
                <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Extrait</span>
                <textarea
                  name="excerpt"
                  rows={3}
                  placeholder="Résumé court facultatif de ta Chronique"
                  className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-sand-50/70 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45"
                />
              </label>

              <label className="block">
                <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Contenu libre</span>
                <textarea
                  name="content"
                  rows={12}
                  required
                  placeholder="Écris ton histoire, ton guide, ta création ou ton accomplissement..."
                  className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-sand-50/70 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45"
                />
              </label>

              <div className="rounded-[2rem] border border-dashed border-champagne/45 bg-sand-50/55 p-6 text-center">
                <p className="font-display text-2xl font-bold text-ink">Ajout d’image</p>
                <p className="mt-2 text-sm text-ink/60">Zone réservée pour intégrer une image dans le contenu.</p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button type="submit">Publier la Chronique</Button>
                <Button type="button" variant="secondary">Aperçu</Button>
              </div>
            </form>

            <aside className="space-y-6">
              <div className="rounded-[2.5rem] border border-champagne/25 bg-sand-50/60 p-7 shadow-soft">
                <SectionTitle eyebrow="Règles" title="Publication libre" />
                <ul className="mt-6 space-y-3 text-sm font-semibold text-ink/65">
                  <li>Publication immédiate.</li>
                  <li>Commentaires toujours ouverts.</li>
                  <li>Pas de validation préalable.</li>
                  <li>Aucune option pour fermer les commentaires.</li>
                </ul>
              </div>
            </aside>
          </section>
        )}
      </Container>
    </main>
  );
}
