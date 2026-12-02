import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import PageCTA from "@/components/shared/PageCTA";
import PageHeader from "@/components/shared/PageHeader";
import Button from "@/components/ui/Button";
import { PROFILE } from "@/data/profile";
import { Download } from "lucide-react";

export const metadata = {
  title: "About",
  description:
    "Learn about Shubham Singh—Full Stack Developer in Dehradun, India building production Next.js, React, Node.js, and MongoDB software.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        current="About"
        eyebrow="About Me"
        title={PROFILE.about.heading}
        description="Full Stack Developer in Dehradun, India building reliable business panels, e-commerce systems, and SaaS web apps worldwide."
      >
        <Button
          href={PROFILE.resumeUrl}
          download="Shubham_Singh_Resume.pdf"
          variant="secondary"
          size="md"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Resume
        </Button>
      </PageHeader>
      <About hideHeading />
      <Skills />
      <PageCTA
        title="Looking for a dependable full stack partner?"
        description="Available for freelance builds, business panels, and product MVP launches worldwide."
      />
    </>
  );
}
