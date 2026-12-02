import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Box,
  Compass,
  ExternalLink,
  FolderKanban,
  Layers,
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
  Star,
  UserCheck,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { CORECODEX_BANNER, SERVICES } from "@/data/services";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import MotionIcon3D from "@/components/ui/MotionIcon3D";
import ProjectCard from "@/components/shared/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const SERVICE_ICONS = {
  Layers,
  Box,
  Bot,
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
};

const EXPLORE_ROUTES = [
  {
    href: "/work",
    title: "Case Studies",
    description: "Filter web apps, business panels, MERN builds, and landing pages.",
    icon: FolderKanban,
  },
  {
    href: "/services",
    title: "Services & Stack",
    description: "Dashboards, full stack apps, 3D tours, AI bots, and SEO.",
    icon: Layers,
  },
  {
    href: "/process",
    title: "How I Work",
    description: "Four transparent stages from discovery brief to launch.",
    icon: Compass,
  },
  {
    href: "/about",
    title: "About Shubham",
    description: "Co-Founder @ CoreCodeX, BullRise & Novanectar experience.",
    icon: UserCheck,
  },
];

export default function HomeHighlights() {
  const flagship = PROJECTS.slice(0, 4);

  return (
    <>
      {/* CoreCodeX Company & Services Bento */}
      <section className="border-y border-indigo-200/60 bg-indigo-50/75 py-12 dark:border-indigo-500/15 dark:bg-[#0C1222]/90 md:border-y-0 md:bg-transparent md:dark:bg-transparent sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Card className="p-4 sm:p-8">
              {/* Top Company Identity Row */}
              <div className="flex flex-col gap-5 border-b border-slate-200/70 dark:border-white/[0.08] pb-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge tone="accent">
                      My Company · Co-Founder &amp; Technical Lead
                    </Badge>
                    <Badge tone="emerald">
                      <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                      {CORECODEX_BANNER.rating}
                    </Badge>
                  </div>
                  <h2 className="mt-3.5 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
                    {CORECODEX_BANNER.name} —{" "}
                    <span className="text-gradient">16+ Digital &amp; Growth Services</span>{" "}
                    Under One Roof
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                    {CORECODEX_BANNER.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Button href="/services" size="md">
                    Explore all services
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    href={CORECODEX_BANNER.url}
                    external
                    variant="secondary"
                    size="md"
                  >
                    Visit corecodex.co.in
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              {/* Quick 6-Pillar Services Grid */}
              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICES.map((service, idx) => {
                  const ServiceIcon = SERVICE_ICONS[service.iconName] || Layers;
                  return (
                    <Link
                      key={service.id}
                      href="/services"
                      className="group/svc flex flex-col justify-between rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-50/75 dark:bg-white/[0.025] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/45 hover:bg-white dark:hover:bg-white/[0.05]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <MotionIcon3D size="sm" floatDelay={idx * 0.2}>
                            <ServiceIcon className="h-4 w-4" aria-hidden="true" />
                          </MotionIcon3D>
                          {service.note && (
                            <span className="rounded-full border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold text-indigo-600 dark:text-cyan-300">
                              {service.note}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3.5 font-display text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover/svc:text-indigo-600 dark:group-hover/svc:text-cyan-300 transition-colors sm:text-base">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {service.description}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-cyan-400">
                        View details
                        <ArrowRight className="h-3 w-3 transition-transform group-hover/svc:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Flagship case studies preview */}
      <section className="border-b border-slate-200/80 bg-slate-100/85 py-12 dark:border-white/[0.06] dark:bg-[#0A0E1A]/90 md:border-b-0 md:bg-transparent md:dark:bg-transparent sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Selected Work"
              title="Live client products & platforms."
              description="A look at live websites and apps I've shipped—explore all case studies and filters on the Work page."
            />
            <Button href="/work" variant="secondary" size="md">
              Explore all work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
            {flagship.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Explore dedicated pages */}
      <section className="border-b border-cyan-200/50 bg-cyan-50/55 py-12 dark:border-cyan-500/10 dark:bg-[#0B1420]/85 md:border-b-0 md:bg-transparent md:dark:bg-transparent sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {EXPLORE_ROUTES.map((item, idx) => {
              const RouteIcon = item.icon;
              return (
                <Reveal key={item.href} delay={idx * 0.05}>
                  <Link href={item.href} className="block h-full">
                    <Card className="flex h-full flex-col justify-between p-5 sm:p-6">
                      <div>
                        <MotionIcon3D size="md" floatDelay={idx * 0.3}>
                          <RouteIcon className="h-5 w-5" aria-hidden="true" />
                        </MotionIcon3D>
                        <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-cyan-400">
                        Open page
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
