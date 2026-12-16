import Link from "next/link";
import type { ProjectCaseStudy } from "@/lib/project-case-studies";

type ProjectCaseStudyProps = {
  study: ProjectCaseStudy;
};

export default function ProjectCaseStudy({
  study,
}: ProjectCaseStudyProps) {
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

      <main>
        <section className="case-study-hero container">
          <Link className="text-link" href="/projects">
            ← All projects
          </Link>

          <p className="eyebrow">
            {study.number} / {study.category}
          </p>

          <h1>{study.title}</h1>
          <h2>{study.headline}</h2>

          <p className="case-study-overview">
            {study.overview}
          </p>

          <div className="case-study-actions">
            <a
              className="button button-primary"
              href={study.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source repository ↗
            </a>

            <a
              className="button button-secondary"
              href={study.actionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              CI workflow ↗
            </a>
          </div>
        </section>

        <section className="section container">
          <p className="eyebrow">01 / PROJECT OVERVIEW</p>
          <h2>Understanding the project.</h2>

          <div className="case-study-grid">
            <article>
              <h3>Context</h3>
              <p>{study.problem.context}</p>
            </article>

            <article>
              <h3>Objective</h3>
              <p>{study.problem.objective}</p>
            </article>
          </div>
        </section>

        <section className="section section-muted">
          <div className="container">
            <p className="eyebrow">02 / REQUIREMENTS</p>
            <h2>What needed to be achieved.</h2>

            <ul className="case-study-list">
              {study.requirements.map((requirement) => (
                <li key={requirement}>{requirement}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section container">
          <p className="eyebrow">03 / SOLUTION ARCHITECTURE</p>
          <h2>How the system is structured.</h2>

          <p className="case-study-overview">
            {study.architecture.summary}
          </p>

          <div className="case-study-grid">
            {study.architecture.components.map((component) => (
              <article key={component.title}>
                <h3>{component.title}</h3>
                <p>{component.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-muted">
          <div className="container">
            <p className="eyebrow">04 / TECHNICAL DECISIONS</p>
            <h2>Why this approach?</h2>

            <div className="case-study-grid">
              {study.decisions.map((decision) => (
                <article key={decision.title}>
                  <h3>{decision.title}</h3>
                  <p>{decision.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container">
          <p className="eyebrow">05 / IMPLEMENTATION</p>
          <h2>Building the solution.</h2>

          {study.implementation.map((stage) => (
            <article
              className="case-study-stage"
              id={stage.id}
              key={stage.id}
            >
              <h3>{stage.title}</h3>
              <p>{stage.introduction}</p>

              <div className="case-study-grid">
                {stage.items.map((item) => (
                  <div key={item.title}>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="section section-muted">
          <div className="container">
            <p className="eyebrow">06 / TESTING & VALIDATION</p>
            <h2>Verifying the results.</h2>

            <ul className="case-study-list">
              {study.validation.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section container">
          <p className="eyebrow">07 / DEPLOYMENT</p>
          <h2>Running the application.</h2>

          <p className="case-study-overview">
            {study.deployment.environment}
          </p>

          <ul className="case-study-list">
            {study.deployment.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </section>

        <section className="section section-muted">
          <div className="container">
            <p className="eyebrow">08 / LIMITATIONS & NEXT STEPS</p>
            <h2>What remains to improve.</h2>

            <ul className="case-study-list">
              {study.limitations.map((limitation) => (
                <li key={limitation}>{limitation}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section container">
          <p className="eyebrow">TECHNOLOGY STACK</p>

          <div className="technology-list">
            {study.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <Link className="text-link" href="/projects">
            ← Back to all projects
          </Link>
        </section>
      </main>
    </>
  );
}