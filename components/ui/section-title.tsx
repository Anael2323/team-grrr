import { BadgePill } from "@/components/ui/badge-pill";

export function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="max-w-3xl">
      <BadgePill>{eyebrow}</BadgePill>
      <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-ink md:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-lg leading-8 text-ink/70">{description}</p> : null}
    </div>
  );
}
