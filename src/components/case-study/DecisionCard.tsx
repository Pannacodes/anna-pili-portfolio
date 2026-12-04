import type { Decision } from "../../types/project";
import RichText from "../ui/RichText";
import TermList from "./TermList";

interface DecisionCardProps {
  decision: Decision;
}

function DecisionCard({ decision }: DecisionCardProps) {
  return (
    <article className="space-y-6 border-t border-line pt-10 first:border-t-0 first:pt-0">
      <h3 className="text-xl font-semibold text-ink">{decision.title}</h3>

      {/* Explanation on the left, the lesson on the right (stacked on mobile) */}
      {/* Side by side only from xl (1280px); earlier, the text column gets too narrow */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0 space-y-4">
          <p className="text-sm leading-relaxed text-ink">
            <RichText text={decision.summary} />
          </p>

          {decision.code && (
            <pre className="overflow-x-auto rounded-xl bg-ink p-4 text-xs leading-relaxed text-page">
              <code>{decision.code}</code>
            </pre>
          )}

          {decision.note && (
            <p className="text-sm leading-relaxed text-muted">
              <RichText text={decision.note} />
            </p>
          )}

          {decision.points && <TermList items={decision.points} />}
        </div>

        <aside className="self-start rounded-card bg-ink p-6">
          <p className="eyebrow text-link-soft">What I learned</p>
          <p className="mt-3 text-sm leading-relaxed text-page">
            <RichText text={decision.learned} />
          </p>
        </aside>
      </div>

      {decision.limitation && (
        <div className="border-l-2 border-line pl-5">
          <p className="eyebrow text-link">Known limitation</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            <RichText text={decision.limitation} />
          </p>
        </div>
      )}
    </article>
  );
}

export default DecisionCard;
