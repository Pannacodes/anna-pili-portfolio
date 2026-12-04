import type { ReactNode } from "react";
import Reveal from "../ui/Reveal";

interface CaseStudySectionProps {
  number: string;
  title: string;
  children: ReactNode;
}

function CaseStudySection({ number, title, children }: CaseStudySectionProps) {
  return (
    <section className="grid grid-cols-1 gap-6 border-t border-line py-16 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12 md:py-24">
      <div className="md:sticky md:top-32 md:self-start">
        <p className="eyebrow text-link">{number}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
          {title}
        </h2>
      </div>

      <Reveal className="min-w-0 space-y-8">{children}</Reveal>
    </section>
  );
}

export default CaseStudySection;
