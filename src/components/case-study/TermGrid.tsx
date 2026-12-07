import type { Term } from "../../types/project";
import RichText from "../ui/RichText";

interface TermGridProps {
  items: Term[];
  columns: 2 | 3;
}

function TermGrid({ items, columns }: TermGridProps) {
  const layout = columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";

  return (
    <div className={`grid grid-cols-1 gap-x-8 gap-y-8 ${layout}`}>
      {items.map(({ term, description }) => (
        <div key={term} className="border-t border-line pt-4">
          <h4 className="text-base font-semibold text-ink">
            <RichText text={term} />
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            <RichText text={description} />
          </p>
        </div>
      ))}
    </div>
  );
}

export default TermGrid;
