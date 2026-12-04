import { Fragment } from "react";
import type { ArchitectureLayer } from "../../types/project";
import FlowArrow from "../ui/FlowArrow";
import RichText from "../ui/RichText";
import TechStack from "./TechStack";

interface ArchitectureDiagramProps {
  layers: ArchitectureLayer[];
  /** Labels for the arrows between layers. */
  connections: string[];
  caption?: string;
}

function ArchitectureDiagram({
  layers,
  connections,
  caption,
}: ArchitectureDiagramProps) {
  return (
    <figure>
      {/* Stacked until xl (1280px): in a row any earlier, the cards get too narrow */}
      <div className="flex flex-col items-stretch gap-3 xl:flex-row xl:items-center">
        {layers.map((layer, index) => (
          <Fragment key={layer.name}>
            <div className="min-w-0 flex-1 self-stretch rounded-card border border-line p-6">
              <p className="eyebrow text-link">{layer.name}</p>
              <div className="mt-3">
                <TechStack technologies={layer.technologies} />
              </div>
              <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm leading-relaxed text-muted">
                {layer.notes.map((note) => (
                  <li key={note}>
                    <RichText text={note} />
                  </li>
                ))}
              </ul>
            </div>

            {index < connections.length && (
              <div className="flex flex-col items-center gap-2 text-center xl:w-24 xl:shrink-0">
                <FlowArrow at="xl" />
                <span className="text-xs text-muted">{connections[index]}</span>
              </div>
            )}
          </Fragment>
        ))}
      </div>

      {caption && (
        <figcaption className="mt-4 text-xs text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}

export default ArchitectureDiagram;
