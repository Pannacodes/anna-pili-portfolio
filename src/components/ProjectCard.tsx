import type { Project } from "../types/project";
import { Link } from "react-router";
import Button from "./ui/Button";
import Tag from "./ui/Tag";

interface ProjectCardProps {
  project: Project;
  isReversed: boolean;
}

function ProjectCard({ project, isReversed }: ProjectCardProps) {
  const path = `/projects/${project.slug}`;

  return (
    <article
      className={`flex w-full flex-col py-12 md:flex-row ${
        isReversed ? "md:flex-row-reverse" : ""
      }`}
    >
      <Link to={path} className="w-full md:w-1/2">
        <img
          src={project.cardImage}
          alt={`${project.title} project`}
          className="h-auto w-full object-contain"
        />
      </Link>

      <div className="flex w-full flex-col justify-center gap-4 py-6 md:w-1/2 md:px-12 md:py-0">
        <Link to={path} className="w-fit">
          <h2 className="text-5xl font-medium text-ink hover:text-link">
            {project.title}
          </h2>
        </Link>

        <p className="text-sm leading-relaxed text-muted">{project.summary}</p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
        </div>

        <div className="pt-2">
          <Button to={path}>view project →</Button>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
