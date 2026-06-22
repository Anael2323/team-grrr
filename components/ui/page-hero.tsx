import type { ReactNode } from "react";
import { BadgePill } from "@/components/ui/badge-pill";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden rounded-[2.75rem] border border-champagne/30 bg-sand-50/55 p-8 shadow-premium md:p-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(255,95,162,0.15),transparent_24rem),radial-gradient(circle_at_85%_15%,rgba(255,138,107,0.22),transparent_26rem)]" />
      <BadgePill>{eyebrow}</BadgePill>
      <h1 className="mt-5 max-w-4xl font-display text-5xl font-bold leading-[0.96] text-ink md:text-7xl">{title}</h1>
      {children ? <div className="mt-6 max-w-3xl text-lg leading-8 text-ink/70">{children}</div> : null}
    </section>
  );
}
