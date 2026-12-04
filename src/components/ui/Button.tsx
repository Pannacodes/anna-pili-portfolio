import type { ReactNode } from "react";
import { Link } from "react-router";

interface ButtonProps {
  children: ReactNode;
  /** Internal route, e.g. "/". */
  to?: string;
  /** External link (opens in a new tab). */
  href?: string;
  /** Use instead of `to` / `href` when the button runs an action. */
  onClick?: () => void;
  variant?: "primary" | "secondary";
}

const base =
  "inline-flex items-center gap-3 rounded-lg border px-6 py-3 text-sm transition-colors";

const variants = {
  primary: "border-ink bg-ink text-page hover:border-link hover:bg-link",
  secondary: "border-line text-ink hover:border-ink",
};

function Button({
  children,
  to,
  href,
  onClick,
  variant = "secondary",
}: ButtonProps) {
  const className = `${base} ${variants[variant]}`;

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}

export default Button;
