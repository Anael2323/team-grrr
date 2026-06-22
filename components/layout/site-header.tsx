import Link from "next/link";
import { auth } from "@/auth";
import { logoutUser } from "@/app/auth-actions";
import { Container } from "@/components/ui/container";
import { mainNav, siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";

export async function SiteHeader() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-40 border-b border-champagne/20 bg-sand-50/90 backdrop-blur-xl">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-ink">
          <span className="grid size-10 place-items-center rounded-full border border-champagne/45 bg-champagneLight/70 text-lg text-ink shadow-glow">ᗯ</span>
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-ink/70 lg:flex">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-roseNeon">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {session?.user ? (
            <>
              <Button href="/profil" variant="secondary">Profil</Button>
              <form action={logoutUser}>
                <Button type="submit">Déconnexion</Button>
              </form>
            </>
          ) : (
            <>
              <Button href="/connexion" variant="secondary">Connexion</Button>
              <Button href="/inscription">Rejoindre la Meute</Button>
            </>
          )}
        </div>
      </Container>
    </header>
  );
}
