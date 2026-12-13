
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    number: "01",
    category: "Full-Stack Software Engineering",
    title: "Budget Buddy",
    description:
      "A full-stack budgeting application built with Next.js, Express.js and SQLite, with Docker-based deployment to AWS EC2 and GitHub Actions validation.",
    technologies: [
      "Next.js",
      "Express.js",
      "SQLite",
      "Docker Compose",
      "GitHub Actions",
      "AWS EC2",
    ],
  },
  {
    number: "02",
    category: "Cloud-Native & DevOps",
    title: "Hands-On Cloud-Native DevOps",
    description:
      "A hands-on platform and operations project using Budget Buddy as a workload to practise Kubernetes, Helm, GitOps automation, monitoring and logging.",
    technologies: [
      "Docker",
      "Kubernetes",
      "Kind",
      "Helm",
      "Argo CD",
      "Prometheus",
      "Grafana",
    ],
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-content">
          <a className="brand" href="#home" aria-label="Jackson Itoro home">
            JACKSON ITORO<span>.</span>
          </a>

          <nav className="main-nav" aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#focus">Focus</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main-content">

        <section className="hero container" id="home">
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">
                SOFTWARE ENGINEERING / DEVOPS / CLOUD
              </p>

              <h1>
                Building software.
                <br />
                Automating delivery.
                <br />
                Operating reliable systems.
              </h1>

              <div className="hero-description">
                <p>
                  I am a software engineering professional focused on
                  DevOps and Cloud Engineering. My interests lie in
                  developing software, automating delivery processes and
                  building the capabilities to operate reliable
                  cloud-native systems.
                </p>

                <p>
                  Alongside my primary career focus, I am developing
                  practical expertise in Data Engineering and Analytics.
                </p>
              </div>

              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  Explore my work <span aria-hidden="true">↗</span>
                </a>

                <a className="button button-secondary" href="#about">
                  About me
                </a>
              </div>

              <p className="hero-note">
                Based in Germany · Digital Technology & Management
              </p>
            </div>

            <div className="hero-portrait">
              <Image
                src="/images/profile.webp"
                alt="Portrait of Jackson Itoro"
                width={1289}
                height={1600}
                sizes="(max-width: 760px) 72vw, 320px"
              />
            </div>
          </div>
        </section>


        <section className="section container" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / SELECTED WORK</p>
              <h2>Engineering in practice.</h2>
            </div>

            <p className="section-intro">
              Practical projects, technical decisions and evidence
              of continuous development.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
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
              </article>
            ))}
          </div>

          <div className="project-actions">
            <Link className="text-link" href="/projects">
              Explore project details ↗
            </Link>

            <a
              className="text-link"
              href="https://github.com/jacksonitoro"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore my GitHub profile ↗
            </a>
          </div>
        </section>

        <section className="section section-muted" id="focus">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 / TECHNICAL DIRECTION</p>
                <h2>Where I focus.</h2>
              </div>

              <p className="section-intro">
                Two complementary engineering disciplines,
                with a clear distinction in professional priority.
              </p>
            </div>

            <div className="focus-grid">
              <article className="focus-card">
                <span className="focus-label">PRIMARY CAREER FOCUS</span>
                <h3>Software & Cloud Engineering</h3>

                <p>
                  Designing, building, testing and improving software
                  systems, with a strong orientation towards DevOps,
                  cloud infrastructure and automation.
                </p>

                <p className="focus-skills">
                  Software Development · Backend · Linux · Docker ·
                  Kubernetes · CI/CD · AWS
                </p>
              </article>

              <article className="focus-card">
                <span className="focus-label">
                  DEVELOPING EXPERTISE
                </span>
                <h3>Data Engineering & Analytics</h3>

                <p>
                  Progressively developing practical skills in data
                  processing, database queries, data pipelines and
                  analytical problem-solving.
                </p>

                <p className="focus-skills">
                  Python · SQL · Pandas · DuckDB · Data Visualisation
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section container" id="about">
          <p className="eyebrow">03 / ABOUT ME</p>

          <div className="about-content">
            <h2>
              Engineering is about solving problems, not just
              using technologies.
            </h2>

            <div>
              <p>
                I am a Digital Technology and Management student at
                OTH Amberg-Weiden, with an academic background in
                Petroleum Engineering and a growing focus on
                software and cloud engineering.
              </p>

              <p>
                My approach is practical: understand the problem,
                design an appropriate solution, build incrementally,
                test every relevant layer, automate delivery and
                continuously improve.
              </p>

              <p>
                I value maintainable software, thoughtful
                architecture, technical evidence and continuous
                learning.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container">
            <p className="eyebrow">04 / GET IN TOUCH</p>
            <h2>Let&apos;s connect.</h2>

            <p>
              Open to professional conversations, engineering
              opportunities and meaningful collaboration.
            </p>

            <a
              className="button button-light"
              href="https://github.com/jacksonitoro"
              target="_blank"
              rel="noopener noreferrer"
            >
              Find me on GitHub ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <span>© 2026 Jackson Itoro</span>
          <span>Designed and built with intention.</span>
        </div>
      </footer>
    </>
  );
}
