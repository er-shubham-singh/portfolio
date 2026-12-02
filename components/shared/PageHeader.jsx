import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/ui/Reveal";

export default function PageHeader({
  current,
  eyebrow,
  title,
  description,
  children,
}) {
  return (
    <section className="relative border-b border-slate-200/70 dark:border-white/[0.06] pb-10 pt-10 sm:pb-12 sm:pt-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <Link
              href="/"
              className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-slate-800 dark:text-slate-200">{current}</span>
          </nav>

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              {eyebrow && (
                <Badge tone="accent" className="mb-4">
                  {eyebrow}
                </Badge>
              )}
              <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-slate-900 dark:text-slate-100 sm:text-5xl sm:leading-[1.08]">
                {title}
              </h1>
              {description && (
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                  {description}
                </p>
              )}
            </div>
            {children && <div className="shrink-0">{children}</div>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
