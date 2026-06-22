import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export function PageShell({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <main className="py-14 md:py-20">
      <Container>
        <PageHero eyebrow={eyebrow} title={title}>
          {children}
        </PageHero>
      </Container>
    </main>
  );
}
