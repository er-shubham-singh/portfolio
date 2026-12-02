import Contact from "@/components/sections/Contact";
import PageHeader from "@/components/shared/PageHeader";
import Badge from "@/components/ui/Badge";
import { PROFILE } from "@/data/profile";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Shubham Singh for freelance Next.js, React, Node.js, and MongoDB web applications and business panels.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        current="Contact"
        eyebrow="Contact"
        title="Have a project in mind?"
        description="Share what you're building and your rough timeline. I respond to every serious inquiry within 24 hours."
      >
        <Badge tone="emerald" className="py-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {PROFILE.availability}
        </Badge>
      </PageHeader>
      <Contact hideHeading />
    </>
  );
}
