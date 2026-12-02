import {
  Bot,
  Box,
  Check,
  ExternalLink,
  Gauge,
  Layers,
  LayoutDashboard,
  Radio,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { CORECODEX_BANNER, SERVICES } from "@/data/services";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import MotionIcon3D from "@/components/ui/MotionIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const ICON_MAP = {
  LayoutDashboard,
  Layers,
  Radio,
  Gauge,
  Box,
  Bot,
  ShoppingBag,
  Sparkles,
};

export default function Services({ hideHeading = false }) {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-slate-200/70 bg-indigo-50/60 py-12 dark:border-white/[0.06] dark:bg-[#0C1222]/85 md:border-b-0 md:bg-transparent md:dark:bg-transparent sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {!hideHeading && (
          <SectionHeading
            eyebrow="Services"
            title="Full stack engineering & CoreCodeX growth systems."
            description="Combining clean web/app development with AI automation, 3D visuals, and marketplace scaling—just what works for your business."
          />
        )}

        {/* CoreCodeX Co-Founder Studio Strip */}
        <Reveal className={hideHeading ? "mb-8" : "mt-10 mb-8"}>
          <Card className="p-4 sm:p-7">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge tone="accent">Co-Founder &amp; Technical Lead</Badge>
                  <Badge tone="emerald">{CORECODEX_BANNER.rating}</Badge>
                </div>
                <h2 className="mt-3 font-display text-xl font-semibold text-slate-900 dark:text-slate-100 sm:text-2xl">
                  {CORECODEX_BANNER.name} — {CORECODEX_BANNER.tagline}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {CORECODEX_BANNER.description}
                </p>
              </div>
              <div className="shrink-0">
                <Button href={CORECODEX_BANNER.url} external variant="secondary" size="md">
                  Visit CoreCodeX
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Card>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName] || Layers;
            return (
              <Reveal key={service.id} delay={index * 0.05} className="min-w-0">
                <Card className="flex h-full flex-col justify-between p-4 sm:p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <MotionIcon3D size="md" floatDelay={index * 0.28}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </MotionIcon3D>
                      {service.note && (
                        <span className="rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                          {service.note}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-slate-900 dark:text-slate-100 sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-200/80 dark:border-white/[0.08] pt-4 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {service.highlights.map((item) => (
                      <li key={item} className="inline-flex items-center gap-1.5">
                        <Check
                          className="h-3.5 w-3.5 text-emerald-500"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
