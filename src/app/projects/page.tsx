import type { Metadata } from "next";
import Link from "next/link";

import ProjectCard from "@/components/projects/project-card";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects | Jackson Itoro",
  description:
    "Engineering projects demonstrating software development, cloud infrastructure, DevOps automation and practical technical experience.",
};

export default function ProjectsPage() {
  return (
    <>
      <header className="site-header">
        <div className="container header-content">
          <Link className="brand" href="/">
            JACKSON ITORO<span>.</span>
          </Link>

          <Link className="button button-secondary" href="/">
            Back to home
          </Link>
        </div>
      </header>

      <main id="main-content">
        <section className="section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                ENGINEERING / SELECTED PROJECTS
              </p>

              <h2>Projects in practice.</h2>
            </div>

            <p className="section-intro">
              Practical engineering work demonstrating how I
              approach problems, make technical decisions,
              implement solutions and validate results.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.number}
                project={project}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <span>© 2026 Jackson Itoro</span>
          <Link href="/">Return to homepage</Link>
        </div>
      </footer>
    </>
  );
}