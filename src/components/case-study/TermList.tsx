import type { Term } from "../../types/project";
import RichText from "../ui/RichText";

interface TermListProps {
  items: Term[];
}

function TermList({ items }: TermListProps) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {items.map(({ term, description }) => (
        <div
          key={term}
          className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4"
        >
          <dt className="text-sm font-medium text-ink">{term}</dt>
          <dd className="text-sm leading-relaxed text-muted">
            <RichText text={description} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default TermList;
