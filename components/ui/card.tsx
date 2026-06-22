import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <article className={`rounded-[2rem] border border-champagne/25 bg-white/38 p-7 shadow-premium backdrop-blur-md ${className}`}>
      {children}
    </article>
  );
}
