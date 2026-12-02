import FeaturedWork from "@/components/sections/FeaturedWork";
import PageCTA from "@/components/shared/PageCTA";
import PageHeader from "@/components/shared/PageHeader";
import Button from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Work & Case Studies",
  description:
    "Explore full stack web apps, business dashboards, MERN platforms, and landing pages engineered by Shubham Singh.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        current="Work"
        eyebrow="Featured Work"
        title="Products & panels built for real operations."
        description="Every project pairs clear product architecture with fast interfaces. Filter by category or open any card for the full problem-to-launch case study."
      >
        <Button href="/contact" size="md">
          Request a similar build
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </PageHeader>
      <FeaturedWork hideHeading />
      <PageCTA
        title="Need a custom dashboard or web app?"
        description="Tell me what your team is managing manually today and we'll scope a fast, reliable build."
      />
    </>
  );
}
