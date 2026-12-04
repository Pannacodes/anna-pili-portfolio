import type { Project } from "../../types/project";
import { dolphinDash } from "./dolphin-dash";
import { mycircle } from "./mycircle";
import { placepulse } from "./placepulse";
import { treasureHunt } from "./treasure-hunt";

/*
  To add a project: create a file next to this one that exports a
  `Project`, then add it to this list. The order here is the order on
  the home page. Its page appears at /projects/<slug> automatically.
*/
export const projects: Project[] = [
  mycircle,
  placepulse,
  dolphinDash,
  treasureHunt,
];

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
