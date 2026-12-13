import Link from "next/link";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-topline">
        <span>{project.number}</span>
        <span>{project.category}</span>
      </div>

      <h3>{project.title}</h3>

      <p className="project-description">
        {project.description}
      </p>

      <div className="technology-list">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <Link
        className="text-link"
        href={project.repositoryUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        View source repository ↗
      </Link>
    </article>
  );
}