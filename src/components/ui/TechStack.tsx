import { skillCategories } from "../../data/skills";

interface TechStackProps {
  technologies: string[];
  /** Centre the list. */
  centered?: boolean;
  /** "sm" for the small row under the page introduction. */
  size?: "sm" | "md";
}

const allSkills = skillCategories.flatMap((category) => category.skills);

const sizes = {
  sm: { text: "text-xs", icon: "h-6 w-6" },
  md: { text: "text-sm", icon: "h-7 w-7" },
};

/**
 * A plain list of technologies, separated by tiny dots. Names that have an
 * icon in src/data/skills.ts are shown with it, first; the rest follow as text.
 */
function TechStack({
  technologies,
  centered = false,
  size = "md",
}: TechStackProps) {
  const withIcon = technologies
    .map((name) => allSkills.find((skill) => skill.name === name))
    .filter((skill) => skill !== undefined);

  const others = technologies.filter(
    (name) => !allSkills.some((skill) => skill.name === name),
  );

  /*
    Each item draws a tiny dot on its left.
    - Left-aligned: the list is pulled 16px left inside a clipping wrapper,
      so the dot before the first item of every row is hidden.
    - Centred: only the very first dot is hidden.
  */
  const dot =
    "before:absolute before:left-1.5 before:top-1/2 before:h-1 before:w-1 before:-translate-y-1/2 before:rounded-full before:bg-muted/50 before:content-['']";
  const item = `relative flex items-center gap-1.5 pl-4 ${dot} ${
    centered ? "first:pl-0 first:before:hidden" : ""
  }`;

  return (
    <div className="overflow-hidden">
      <ul
        className={`flex flex-wrap items-center gap-x-2 gap-y-2 ${sizes[size].text} ${
          centered ? "justify-center" : "-ml-4"
        }`}
      >
        {withIcon.map((skill) => (
          <li key={skill.name} className={`${item} text-ink`}>
            <img
              src={skill.icon}
              alt=""
              className={`${sizes[size].icon} object-contain`}
            />
            {skill.name}
          </li>
        ))}

        {others.map((name) => (
          <li key={name} className={`${item} text-muted`}>
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TechStack;
