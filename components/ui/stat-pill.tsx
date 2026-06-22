export function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-full border border-champagne/30 bg-sand-50/70 px-5 py-3 shadow-glow">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/55">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold text-ink">{value}</p>
    </div>
  );
}
