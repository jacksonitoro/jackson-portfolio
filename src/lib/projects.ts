export type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  repositoryUrl: string;
};

export const projects: Project[] = [
  {
    number: "01",
    category: "Full-Stack Software Engineering",
    title: "Budget Buddy",
    description:
      "A full-stack budgeting application built with Next.js, Express.js and SQLite. The project includes Docker-based deployment, AWS EC2 hosting and automated CI validation.",
    technologies: [
      "Next.js",
      "Express.js",
      "SQLite",
      "Docker Compose",
      "GitHub Actions",
      "AWS EC2",
    ],
    repositoryUrl: "https://github.com/jacksonitoro/budget-buddy",
  },
  {
    number: "02",
    category: "Cloud-Native & DevOps",
    title: "Hands-On Cloud-Native DevOps",
    description:
      "A practical cloud-native learning project extending Budget Buddy through Kubernetes deployments, Helm packaging, GitOps automation and monitoring with Prometheus and Grafana.",
    technologies: [
      "Docker",
      "Kubernetes",
      "Kind",
      "Helm",
      "Argo CD",
      "Prometheus",
      "Grafana",
    ],
    repositoryUrl:
      "https://github.com/jacksonitoro/Hands-On-CloudNative-DevOps",
  },
];