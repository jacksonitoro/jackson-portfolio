import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProjectCaseStudy from "@/components/projects/project-case-study";
import { projectCaseStudies } from "@/lib/project-case-studies";

export const metadata: Metadata = {
  title: "Budget Buddy | Jackson Itoro",
  description:
    "Case study covering the architecture, implementation, testing and AWS deployment of Budget Buddy.",
};

export default function BudgetBuddyPage() {
  const study = projectCaseStudies.find(
    (project) => project.slug === "budget-buddy"
  );

  if (!study) {
    notFound();
  }

  return <ProjectCaseStudy study={study} />;
}