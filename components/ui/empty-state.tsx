import { Button } from "@/components/ui/button";

export function EmptyState({ title, description, actionLabel, actionHref }: { title: string; description: string; actionLabel?: string; actionHref?: string }) {
  return (
    <div className="rounded-[2rem] border border-dashed border-champagne/45 bg-sand-50/45 p-8 text-center">
      <p className="font-display text-3xl font-bold text-ink">{title}</p>
      <p className="mx-auto mt-3 max-w-xl leading-7 text-ink/65">{description}</p>
      {actionLabel && actionHref ? <Button href={actionHref} className="mt-6">{actionLabel}</Button> : null}
    </div>
  );
}
