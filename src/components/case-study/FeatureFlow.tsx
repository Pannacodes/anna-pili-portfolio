import type { Feature } from "../../types/project";
import CaseStudyImage from "./CaseStudyImage";
import FlowArrow from "../ui/FlowArrow";
import RichText from "../ui/RichText";

interface FeatureFlowProps {
  feature: Feature;
}

function FeatureFlow({ feature }: FeatureFlowProps) {
  return (
    <article className="space-y-5">
      <h3 className="text-xl font-semibold text-ink">{feature.title}</h3>

      {/* Side by side on desktop, stacked on mobile. The arrow appears as you scroll. */}
      <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        <div className="min-w-0 flex-1 self-stretch border-t border-line pt-6 pb-2 md:pb-6">
          <p className="eyebrow text-link">What it does</p>
          <p className="mt-3 text-sm leading-relaxed text-ink">
            <RichText text={feature.whatItDoes} />
          </p>
        </div>

        <FlowArrow />

        <div className="min-w-0 flex-1 self-stretch rounded-card bg-ink p-6">
          <p className="eyebrow text-link-soft">How I built it</p>
          <p className="mt-3 text-sm leading-relaxed text-page">
            <RichText text={feature.howItWorks} />
          </p>
        </div>
      </div>

      {feature.image && <CaseStudyImage {...feature.image} />}
    </article>
  );
}

export default FeatureFlow;
