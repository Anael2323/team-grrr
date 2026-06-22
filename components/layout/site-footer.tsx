import Link from "next/link";
import { Container } from "@/components/ui/container";
import { mainNav, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-champagne/20 bg-sand-50/80">
      <Container className="py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-display text-2xl font-bold text-ink">{siteConfig.name}</p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-ink/70">{siteConfig.slogan}</p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-ink/70">
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-roseNeon">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
