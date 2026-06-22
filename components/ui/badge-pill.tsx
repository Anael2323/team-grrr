export function BadgePill({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-roseNeon/20 bg-roseNeon/[0.08] px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-roseNeon">
      {children}
    </span>
  );
}
