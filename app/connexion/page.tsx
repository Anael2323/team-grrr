import Link from "next/link";
import { BadgePill } from "@/components/ui/badge-pill";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { loginUser } from "@/app/auth-actions";

type LoginPageProps = {
  searchParams?: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const error = (await searchParams)?.error;
  return (
    <main className="py-14 md:py-20">
      <Container>
        <section className="relative mx-auto max-w-3xl overflow-hidden rounded-[3rem] border border-champagne/30 bg-sand-50/70 p-8 shadow-premium md:p-12">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(255,95,162,0.12),transparent_22rem),radial-gradient(circle_at_82%_0%,rgba(255,138,107,0.2),transparent_24rem),linear-gradient(135deg,rgba(255,250,241,0.94),rgba(248,236,217,0.78),rgba(244,215,199,0.48))]" />
          <BadgePill>Connexion</BadgePill>
          <h1 className="mt-6 font-display text-5xl font-bold text-ink md:text-7xl">Retrouve la Meute</h1>
          <p className="mt-5 text-lg leading-8 text-ink/70">
            Une porte simple et lumineuse vers ton profil, tes Chroniques et ton parcours Team Grrr.
          </p>

          <form action={loginUser} className="mt-8 grid gap-5">
            <label className="block">
              <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Email</span>
              <input name="email" type="email" required placeholder="membre@teamgrrr.fr" className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-white/55 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45" />
            </label>
            <label className="block">
              <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink/55">Mot de passe</span>
              <input name="password" type="password" required placeholder="••••••••" className="mt-3 w-full rounded-[1.5rem] border border-champagne/25 bg-white/55 px-5 py-4 text-ink outline-none transition placeholder:text-ink/35 focus:border-roseNeon/45" />
            </label>
            {error ? (
              <div className="rounded-[1.5rem] border border-roseNeon/25 bg-roseNeon/10 p-4 text-sm font-semibold text-ink/70">
                {error === "credentials" ? "Email ou mot de passe incorrect." : "Renseigne ton email et ton mot de passe."}
              </div>
            ) : null}
            <Button type="submit">Connexion</Button>
          </form>

          <p className="mt-7 text-sm font-semibold text-ink/65">
            Pas encore dans la Meute ?{" "}
            <Link href="/inscription" className="text-roseNeon transition hover:text-ink">
              Créer un compte
            </Link>
          </p>
        </section>
      </Container>
    </main>
  );
}
