import Process from "@/components/sections/Process";
import PageCTA from "@/components/shared/PageCTA";
import PageHeader from "@/components/shared/PageHeader";
import Button from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Process",
  description:
    "How Shubham Singh takes projects from initial discussion and UX structure through clean full stack build and launch.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        current="Process"
        eyebrow="Process"
        title="Predictable execution, from first brief to launch."
        description="Four transparent stages so you always know what is being built, why, and when it ships."
      >
        <Button href="/work" variant="secondary" size="md">
          See shipped projects
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </PageHeader>
      <Process hideHeading />
      <PageCTA
        title="Let's map out Step 01 together."
        description="Book a focused 20-minute brief or send your requirements to get started."
      />
    </>
  );
}
