/*
  The shape of a project. Each project lives in its own file in
  src/content/projects/ and is listed in src/content/projects/index.ts.

  Wrap code in `backticks` inside any text and it is shown as inline code.
*/

export interface Term {
  term: string;
  description: string;
}

export interface ImageContent {
  /** Path in /public, e.g. "/images/projects/mycircle/hero.png". Leave empty to show a placeholder. */
  src?: string;
  alt: string;
  /** Text shown inside the placeholder. */
  label: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  whatItDoes: string;
  howItWorks: string;
  image?: ImageContent;
}

export interface Decision {
  title: string;
  summary: string;
  /** Short code example, shown under the summary. */
  code?: string;
  note?: string;
  points?: Term[];
  limitation?: string;
  learned: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ArchitectureLayer {
  name: string;
  /** Shown with icons where src/data/skills.ts has one. Optional, to avoid repeating a stack. */
  technologies?: string[];
  notes: string[];
}

/*
  A block is one piece of content inside a section. The `type` decides
  which component draws it (see components/case-study/BlockRenderer.tsx).
*/
export type Block =
  /** Large introductory paragraph. */
  | { type: "lead"; text: string }
  /** Body paragraph. "muted" is softer; "note" is small and softer. */
  | { type: "text"; text: string; tone?: "default" | "muted" | "note" }
  /** Highlighted box for a key idea. */
  | { type: "callout"; text: string }
  /** Cards with a term and a description. */
  | { type: "terms"; label?: string; items: Term[]; columns?: 2 | 3 }
  /** One image, or a desktop + mobile pair. */
  | {
      type: "images";
      items: ImageContent[];
      layout?: "single" | "desktop-mobile";
    }
  | {
      type: "architecture";
      /** Small label above the diagram, e.g. "Adding a place". */
      label?: string;
      layers: ArchitectureLayer[];
      /** Labels for the arrows between layers (one fewer than layers). */
      connections: string[];
      caption?: string;
    }
  | { type: "features"; items: Feature[] }
  | { type: "decisions"; items: Decision[] }
  | { type: "stats"; items: Stat[] }
  /** "What I developed" and "What I'd improve next" side by side. */
  | { type: "learnings"; skills: string[]; improvements: string[] };

export interface Section {
  /** The page numbers sections automatically (01, 02, …). */
  title: string;
  blocks: Block[];
}

export interface Project {
  /** Used in the URL: /projects/<slug>. */
  slug: string;
  title: string;
  /** Short text on the home page card. */
  summary: string;
  cardImage: string;
  /** Small line above the title, e.g. "Case study · Full-stack web app". */
  eyebrow: string;
  /** Introduction paragraph at the top of the project page. */
  overview: string;
  /**
   * Every technology used, shown as tags on the home page card. On the project
   * page they appear in the architecture diagram; a project without one shows
   * this list under the introduction instead.
   */
  technologies: string[];
  liveUrl?: string;
  codeLinks?: Link[];
  heroImage?: ImageContent;
  sections: Section[];
}
