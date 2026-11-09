import { Metadata } from "next";
import { PROJECTS_DATA } from "@/content/projects/data";
import { ProjectGrid } from "@/features/projects/ProjectGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Projects | Dibyanshu Sharma - BI & AI Platforms",
  description:
    "Explore enterprise projects by Dibyanshu Sharma: DataPilot conversational AI platform, NRM India revenue management dashboard, and Deloitte Power BI ecosystem modernization.",
});

export default function ProjectsPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portfolio & Case Studies"
          title="Featured"
          highlight="Projects"
          description="A selection of high-impact platforms spanning LLM-powered natural language BI, enterprise revenue optimization, and large-scale data lakehouse ingestion."
        />

        <ProjectGrid projects={PROJECTS_DATA} />
      </div>
    </div>
  );
}
