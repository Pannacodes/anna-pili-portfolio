import { skillCategories } from "../../data/skills";

interface TechStackProps {
  technologies: string[];
  /** Centre the list. */
  centered?: boolean;
}

const allSkills = skillCategories.flatMap((category) => category.skills);

/**
 * A plain list of technologies (no bubbles). Names that have an icon in
 * src/data/skills.ts are shown with it, first; the rest follow as text.
 */
function TechStack({ technologies, centered = false }: TechStackProps) {
  const withIcon = technologies
    .map((name) => allSkills.find((skill) => skill.name === name))
    .filter((skill) => skill !== undefined);

  const others = technologies.filter(
    (name) => !allSkills.some((skill) => skill.name === name),
  );

  /*
    Each item has a thin line on its left. The list is pulled 13px to the
    left inside a clipping wrapper, so the line before the first item of
    every row is hidden and only the lines *between* items show.
  */
  const item = "flex items-center gap-1.5 border-l border-line px-3";

  return (
    <div className="overflow-hidden">
      <ul
        className={`-ml-[13px] flex flex-wrap items-center gap-y-2 text-sm ${
          centered ? "justify-center" : ""
        }`}
      >
        {withIcon.map((skill) => (
          <li key={skill.name} className={`${item} text-ink`}>
            <img src={skill.icon} alt="" className="h-5 w-5 object-contain" />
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
