import { Navigate, useParams } from "react-router";
import BlockRenderer from "../components/case-study/BlockRenderer";
import CaseStudyImage from "../components/case-study/CaseStudyImage";
import CaseStudySection from "../components/case-study/CaseStudySection";
import TechStack from "../components/case-study/TechStack";
import ScrollProgress from "../components/layout/ScrollProgress";
import Button from "../components/ui/Button";
import { getProject } from "../content/projects";

/** One page for every project. The content comes from src/content/projects. */
function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const lastIndex = project.sections.length - 1;
  // Is the stack already shown inside an architecture diagram?
  const stackInDiagram = project.sections.some((section) =>
    section.blocks.some(
      (block) =>
        block.type === "architecture" &&
        block.layers.some((layer) => (layer.technologies?.length ?? 0) > 0),
    ),
  );

  const endLinks = (
    <div className="flex flex-wrap gap-3 pt-4">
      {project.codeLinks?.map((link) => (
        <Button key={link.href} href={link.href}>
          <span>{link.label}</span>
          <span>↗</span>
        </Button>
      ))}
      <Button to="/">← back to home</Button>
    </div>
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10 md:py-16">
      <ScrollProgress />

      {/* Top bar: back on the left, live project on the right */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button to="/">← back to home</Button>

        {project.liveUrl && (
          <Button href={project.liveUrl} variant="primary">
            <span>view live project</span>
            <span>↗</span>
          </Button>
        )}
      </div>

      {/* Introduction, centred */}
      <header className="mt-12 text-center md:mt-16">
        <p className="eyebrow text-link">{project.eyebrow}</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-ink md:text-6xl">
          {project.title}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink">
          {project.overview}
        </p>

        {/* Show the stack here unless a diagram already lists it */}
        {!stackInDiagram && (
          <div className="mx-auto mt-8 max-w-2xl border-t border-line pt-6">
            <TechStack technologies={project.technologies} centered />
          </div>
        )}
      </header>

      {/* Hero image: its bottom edge sits straight on the top line of section 01, like a clean cut */}
      {project.heroImage && (
        <figure className="mt-12 md:mt-16">
          {project.heroImage.src ? (
            <img
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              className="block h-auto w-full"
            />
          ) : (
            <CaseStudyImage {...project.heroImage} />
          )}
        </figure>
      )}

      {/* Numbered sections */}
      {/* No space after a hero image, so section 01's line meets it directly */}
      <div className={project.heroImage ? "" : "mt-16 md:mt-24"}>
        {project.sections.map((section, index) => (
          <CaseStudySection
            key={section.title}
            number={String(index + 1).padStart(2, "0")}
            title={section.title}
          >
            {section.blocks.map((block, blockIndex) => (
              <BlockRenderer key={blockIndex} block={block} />
            ))}

            {/* Code links and a way back, at the end of the last section */}
            {index === lastIndex && endLinks}
          </CaseStudySection>
        ))}
      </div>

      {/* A project without sections still gets its links */}
      {project.sections.length === 0 && <div className="mt-16">{endLinks}</div>}
    </main>
  );
}

export default ProjectPage;
