import type { Block } from "../../types/project";
import RichText from "../ui/RichText";
import ArchitectureDiagram from "./ArchitectureDiagram";
import CaseStudyImage from "./CaseStudyImage";
import DecisionCard from "./DecisionCard";
import FeatureFlow from "./FeatureFlow";
import Learnings from "./Learnings";
import StatGrid from "./StatGrid";
import TermGrid from "./TermGrid";

interface BlockRendererProps {
  block: Block;
}

const textTones = {
  default: "text-base text-ink",
  muted: "text-base text-muted",
  note: "text-sm text-muted",
};

/** Draws one content block. To add a new kind of block, add it to `Block` in types/project.ts and a case here. */
function BlockRenderer({ block }: BlockRendererProps) {
  switch (block.type) {
    case "lead":
      return (
        <p className="max-w-2xl text-xl leading-relaxed text-ink">
          <RichText text={block.text} />
        </p>
      );

    case "text":
      return (
        <p
          className={`max-w-2xl leading-relaxed ${textTones[block.tone ?? "default"]}`}
        >
          <RichText text={block.text} />
        </p>
      );

    case "callout":
      return (
        <div className="max-w-2xl rounded-card bg-ink p-6">
          <p className="text-sm leading-relaxed text-page">
            <RichText text={block.text} />
          </p>
        </div>
      );

    case "terms":
      return (
        <div className="space-y-3">
          {block.label && <p className="eyebrow text-link">{block.label}</p>}
          <TermGrid items={block.items} columns={block.columns ?? 2} />
        </div>
      );

    case "images": {
      const [desktop, mobile] = block.items;

      if (block.layout === "desktop-mobile" && desktop && mobile) {
        return (
          <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-[3fr_1fr]">
            <CaseStudyImage {...desktop} />
            <div className="mx-auto w-full max-w-[220px] md:max-w-none">
              <CaseStudyImage {...mobile} aspect="aspect-[9/16]" />
            </div>
          </div>
        );
      }

      return (
        <div className="space-y-6">
          {block.items.map((image) => (
            <CaseStudyImage key={image.label} {...image} />
          ))}
        </div>
      );
    }

    case "architecture":
      return (
        <ArchitectureDiagram
          label={block.label}
          layers={block.layers}
          connections={block.connections}
          caption={block.caption}
        />
      );

    case "features":
      return (
        <div className="space-y-14">
          {block.items.map((feature) => (
            <FeatureFlow key={feature.title} feature={feature} />
          ))}
        </div>
      );

    case "decisions":
      return (
        <div className="space-y-14">
          {block.items.map((decision) => (
            <DecisionCard key={decision.title} decision={decision} />
          ))}
        </div>
      );

    case "stats":
      return <StatGrid items={block.items} />;

    case "learnings":
      return (
        <Learnings skills={block.skills} improvements={block.improvements} />
      );
  }
}

export default BlockRenderer;
