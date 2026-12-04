import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
}

/** Small rounded label, used for technologies. */
function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted">
      {children}
    </span>
  );
}

export default Tag;
