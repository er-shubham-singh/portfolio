import { ArrowUpRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function PageCTA({
  title = "Ready to build something your team enjoys using?",
  description = "Share your scope or timeline and get a clear plan within 24 hours.",
  primaryLabel = "Start a project",
  primaryHref = "/contact",
}) {
  return (
    <section className="border-t border-slate-200/70 bg-slate-100/80 py-12 dark:border-white/[0.06] dark:bg-[#0D1321]/85 md:border-t-0 md:bg-transparent md:dark:bg-transparent md:pb-20 md:pt-4">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] glass-surface p-4 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button href={primaryHref} size="md">
                {primaryLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={getWhatsAppUrl()}
                external
                variant="secondary"
                size="md"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
