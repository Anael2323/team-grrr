import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { StatPill } from "@/components/ui/stat-pill";
import { registerUser } from "@/app/auth-actions";

import { constitutionArticles } from "@/data/constitution";

type SignupPageProps = {
  searchParams?: Promise<{ error?: string }>;
};

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const error = (await searchParams)?.error;
  return (
    <main className="py-14 md:py-20">
      <Container className="space-y-10">
        <section className="relative overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 p-8 shadow-premium md:p-12 lg:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(255,95,162,0.13),transparent_24rem),radial-gradient(circle_at_82%_0%,rgba(255,138,107,0.22),transparent_28rem),linear-gradient(135deg,rgba(255,250,241,0.94),rgba(248,236,217,0.8),rgba(244,215,199,0.54))]" />
          <BadgePill>Entrée dans la Meute</BadgePill>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-tight text-ink md:text-7xl">Inscription</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/70">
            Un parcours réel, simple et lumineux, pour créer ton compte et entrer dans la Meute.
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-4">
            {["Bienvenue", "Création du compte", "Constitution", "Bienvenue dans la Meute"].map((step, index) => (
              <div key={step} className="rounded-[2rem] border border-champagne/25 bg-white/45 p-5 shadow-soft">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-roseNeon">Étape {index + 1}</p>
                <p className="mt-2 font-display text-2xl font-bold text-ink">{step}</p>
              </div>
            ))}
          </aside>

          <div className="space-y-8">
            <section className="rounded-[2.75rem] border border-champagne/25 bg-white/45 p-8 shadow-soft md:p-10">
              <BadgePill>Étape 1</BadgePill>
              <h2 className="mt-5 font-display text-5xl font-bold text-ink">Bienvenue dans Team Grrr</h2>
              <div className="mt-7 grid gap-4 md:grid-cols-3">
                {["Écris ton histoire.", "Laisse ton héritage.", "Rejoins la Meute."].map((line) => (
                  <div key={line} className="rounded-[2rem] border border-champagne/25 bg-sand-50/60 p-6 shadow-glow">
                    <p className="font-display text-3xl font-bold leading-tight text-ink">{line}</p>
                  </div>
                ))}
              </div>
              <Button href="#creation-compte" className="mt-8">Commencer</Button>
            </section>

            <section id="creation-compte" className="rounded-[2.75rem] border border-champagne/25 bg-white/45 p-8 shadow-soft md:p-10">
              <BadgePill>Étape 2</BadgePill>
              <h2 className="mt-5 font-display text-4xl font-bold text-ink md:text-5xl">Création du compte</h2>
              <form id="signup-form" action={registerUser} className="mt-7 grid gap-5">
                <label className="block">
                  <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Email</span>
                  <input name="email" type="email" required placeholder="membre@teamgrrr.fr" className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-sand-50/70 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45" />
                </label>
                <label className="block">
                  <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Pseudo</span>
                  <input name="pseudo" type="text" required placeholder="Ton pseudo dans la Meute" className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-sand-50/70 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45" />
                </label>
                <label className="block">
                  <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Mot de passe</span>
                  <input name="password" type="password" required placeholder="••••••••" className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-sand-50/70 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45" />
                </label>
                {error ? (
                  <div className="rounded-[1.5rem] border border-roseNeon/25 bg-roseNeon/10 p-4 text-sm font-semibold text-ink/70">
                    {error === "exists" ? "Un compte existe déjà avec cet email." : "Renseigne tous les champs et accepte la Constitution."}
                  </div>
                ) : null}
                <Button type="submit">Rejoindre la Meute</Button>
              </form>
            </section>

            <section className="rounded-[2.75rem] border border-champagne/25 bg-sand-50/60 p-8 shadow-soft md:p-10">
              <BadgePill>Étape 3</BadgePill>
              <h2 className="mt-5 font-display text-4xl font-bold text-ink md:text-5xl">Constitution</h2>
              <div className="mt-7 grid gap-3 md:grid-cols-2">
                {constitutionArticles.map((article, index) => (
                  <div key={article.title} className="rounded-[1.5rem] border border-champagne/20 bg-white/45 p-4">
                    <p className="text-sm font-bold text-roseNeon">Article {index + 1}</p>
                    <p className="mt-1 font-semibold text-ink/75">{article.title}</p>
                  </div>
                ))}
              </div>
              <label className="mt-7 flex items-center gap-3 rounded-[1.5rem] border border-champagne/25 bg-white/45 p-4 font-bold text-ink">
                <input form="signup-form" name="constitution" type="checkbox" required className="size-5 accent-[#d9b46f]" />
                J’accepte la Constitution de Team Grrr
              </label>
            </section>

            <section className="rounded-[2.75rem] border border-champagne/25 bg-white/45 p-8 shadow-soft md:p-10">
              <BadgePill>Étape 4</BadgePill>
              <h2 className="mt-5 font-display text-4xl font-bold text-ink md:text-5xl">Bienvenue dans la Meute</h2>
              <div className="mt-7 grid gap-4 md:grid-cols-4">
                <StatPill label="Rang" value="Recrue" />
                <StatPill label="Réputation" value="0" />
                <StatPill label="Chroniques" value="0" />
                <StatPill label="Badges" value="0" />
              </div>
              <Button href="/" className="mt-8">Découvrir Team Grrr</Button>
            </section>
          </div>
        </section>
      </Container>
    </main>
  );
}
