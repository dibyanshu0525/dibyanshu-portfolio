import { Metadata } from "next";
import { BookOpen, Sparkles, ExternalLink } from "lucide-react";
import { MediumFeedList } from "@/features/blog/MediumFeedList";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { constructMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = constructMetadata({
  title: "Medium Blog | Dibyanshu Sharma",
  description:
    "Read articles by Dibyanshu Sharma on enterprise Business Intelligence comparisons, Power BI vs Tableau, DAX optimization, and data engineering architectures.",
});

export default function BlogPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Dynamic Medium Integration"
          title="Technical"
          highlight="Publications"
          description="Live articles synchronized directly from Medium. Covering modern enterprise BI platforms, data modeling best practices, and career-defining project architectures."
        />

        {/* Dynamic Medium Feed Component */}
        <MediumFeedList />
      </div>
    </div>
  );
}
