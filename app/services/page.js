import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import PageCTA from "@/components/shared/PageCTA";
import PageHeader from "@/components/shared/PageHeader";
import Button from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Services & Tech Stack",
  description:
    "Business panels, full stack Next.js & MERN applications, real-time Socket.io systems, and Core Web Vitals optimization.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        current="Services"
        eyebrow="Services · CoreCodeX"
        title="Full stack engineering & business growth systems."
        description="Backed by CoreCodeX (corecodex.co.in): custom Next.js/MERN platforms, 3D virtual tours, 24/7 WhatsApp AI chatbots, marketplace growth, and brand identity."
      >
        <Button href="/contact" size="md">
          Get a quote
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </PageHeader>
      <Services hideHeading />
      <Skills />
      <PageCTA
        title="Not sure which engagement fits best?"
        description="Send a quick brief on your goals and I'll recommend a clear scope, stack, and milestone timeline."
      />
    </>
  );
}
