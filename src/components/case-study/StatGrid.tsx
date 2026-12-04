import type { Stat } from "../../types/project";

interface StatGridProps {
  items: Stat[];
}

function StatGrid({ items }: StatGridProps) {
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4">
      {items.map((stat) => (
        // The label comes first for screen readers; flex-col-reverse shows the number on top.
        <div key={stat.label} className="flex flex-col-reverse">
          <dt className="mt-3 border-t border-line pt-3 text-xs text-muted">
            {stat.label}
          </dt>
          <dd className="text-5xl font-semibold tracking-tight text-ink">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default StatGrid;
