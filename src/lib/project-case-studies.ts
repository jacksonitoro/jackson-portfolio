export type CaseStudyItem = {
  title: string;
  description: string;
};

export type CaseStudySection = {
  id: string;
  title: string;
  introduction: string;
  items: CaseStudyItem[];
};

export type ProjectCaseStudy = {
  slug: string;
  number: string;
  category: string;
  title: string;
  headline: string;
  overview: string;

  repositoryUrl: string;
  actionsUrl: string;

  technologies: string[];

  problem: {
    context: string;
    objective: string;
  };

  requirements: string[];

  architecture: {
    summary: string;
    components: CaseStudyItem[];
  };

  decisions: CaseStudyItem[];

  implementation: CaseStudySection[];

  validation: string[];

  deployment: {
    environment: string;
    details: string[];
  };

  limitations: string[];
};

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    slug: "budget-buddy",
    number: "01",
    category: "Full-Stack Software Engineering",
    title: "Budget Buddy",
    headline:
      "Building and deploying a full-stack budgeting application.",

    overview:
      "A full-stack budgeting application developed with Next.js, Express.js and SQLite. The project demonstrates application architecture, containerisation, automated validation and deployment to AWS EC2.",

    repositoryUrl:
      "https://github.com/jacksonitoro/budget-buddy",

    actionsUrl:
      "https://github.com/jacksonitoro/budget-buddy/actions/runs/33975362915",

    technologies: [
      "Next.js",
      "React",
      "Express.js",
      "Node.js",
      "SQLite",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "AWS EC2",
    ],

    problem: {
      context:
        "The project required a working budgeting application that could support budget and expense management while providing practical experience in full-stack application development and deployment.",

      objective:
        "Build a functional frontend and backend, persist application data, containerise the application and establish an automated workflow for validating changes.",
    },

    requirements: [
      "Provide a web interface for managing budgets and expenses.",
      "Expose backend functionality through REST API endpoints.",
      "Persist application data using SQLite.",
      "Separate frontend and backend responsibilities.",
      "Run the application services using Docker Compose.",
      "Automate build and integration checks with GitHub Actions.",
    ],

    architecture: {
      summary:
        "A layered full-stack architecture separates the presentation layer, backend API, business logic and data persistence. Docker Compose coordinates the application services.",

      components: [
        {
          title: "Frontend",
          description:
            "Next.js and React provide the user interface and communicate with the backend API.",
        },
        {
          title: "Backend API",
          description:
            "Express.js handles HTTP requests and exposes health, budget and expense endpoints.",
        },
        {
          title: "Business logic",
          description:
            "Controllers, services and models separate request handling, application logic and data operations.",
        },
        {
          title: "Database",
          description:
            "SQLite stores budget and expense records.",
        },
        {
          title: "Container orchestration",
          description:
            "Docker Compose coordinates the frontend and backend containers.",
        },
        {
          title: "Continuous integration",
          description:
            "GitHub Actions automates build, startup and application smoke checks.",
        },
      ],
    },

    decisions: [
      {
        title: "Separate frontend and backend",
        description:
          "Next.js handles the presentation layer while Express.js provides the backend API. This establishes clear application boundaries.",
      },
      {
        title: "Use a layered backend structure",
        description:
          "Routes, controllers, services and models separate HTTP concerns, business logic and data access.",
      },
      {
        title: "Use SQLite for the MVP",
        description:
          "SQLite provides lightweight relational persistence without introducing a separate database server.",
      },
      {
        title: "Use Docker Compose",
        description:
          "The frontend and backend can be built and started together through a repeatable multi-container configuration.",
      },
      {
        title: "Automate validation with GitHub Actions",
        description:
          "Build and runtime checks provide repeatable evidence that application changes do not break the core workflow.",
      },
    ],

    implementation: [
      {
        id: "frontend",
        title: "Frontend development",
        introduction:
          "Developed the budgeting interface using Next.js and React.",

        items: [
          {
            title: "User interface",
            description:
              "Implemented the application dashboard and budget and expense management workflows.",
          },
          {
            title: "API integration",
            description:
              "Used a frontend API service to communicate with backend endpoints.",
          },
        ],
      },
      {
        id: "backend",
        title: "Backend development",
        introduction:
          "Implemented the application API using Express.js and SQLite.",

        items: [
          {
            title: "API endpoints",
            description:
              "Implemented health, budget and expense routes.",
          },
          {
            title: "Layered structure",
            description:
              "Organised backend functionality into routes, controllers, services and models.",
          },
          {
            title: "Persistence",
            description:
              "Used SQLite for storing application data.",
          },
        ],
      },
      {
        id: "containerisation",
        title: "Containerisation",
        introduction:
          "Prepared the application for repeatable container-based execution.",

        items: [
          {
            title: "Dockerfiles",
            description:
              "Created separate container build configurations for the frontend and backend.",
          },
          {
            title: "Docker Compose",
            description:
              "Configured the application services to run together.",
          },
        ],
      },
      {
        id: "automation",
        title: "Continuous integration",
        introduction:
          "Established an automated GitHub Actions validation workflow.",

        items: [
          {
            title: "Build validation",
            description:
              "Built the frontend and the frontend and backend Docker images.",
          },
          {
            title: "Runtime validation",
            description:
              "Started the Compose application and checked backend health and frontend availability.",
          },
          {
            title: "API smoke testing",
            description:
              "Executed an expense API smoke test before cleaning up the Compose environment.",
          },
        ],
      },
    ],

    validation: [
      "Frontend production build completed successfully in GitHub Actions.",
      "Frontend and backend Docker images built successfully.",
      "Docker Compose application started successfully.",
      "Backend health endpoint /api/health responded successfully.",
      "Frontend availability check passed.",
      "Expense API smoke test passed.",
      "Compose environment cleanup completed.",
      "Documented browser testing covered budget and expense creation.",
      "Documented persistence testing confirmed data remained available after backend container recreation.",
    ],

    deployment: {
      environment:
        "AWS EC2 cloud deployment MVP in the eu-central-1 region.",

      details: [
        "EC2 instance type: t3.small.",
        "Operating system: Ubuntu 24.04.",
        "Docker Engine and Docker Compose installed on the instance.",
        "Application images pulled from Docker Hub.",
        "SQLite data stored using a host-mounted persistent volume.",
      ],
    },

    limitations: [
      "The deployment represents a learning MVP, not a production-ready cloud architecture.",
      "No load balancer or autoscaling configuration was implemented.",
      "SQLite was retained rather than migrating to Amazon RDS.",
      "Production Kubernetes deployment on AWS was not part of this deployment.",
      "Infrastructure as Code and advanced infrastructure monitoring remain future improvements.",
    ],
  },
];