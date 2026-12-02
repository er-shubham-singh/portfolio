import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import MotionIcon3D from "@/components/ui/MotionIcon3D";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — Case Study`,
    description: project.outcome,
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.outcome,
    },
  };
}

export default function ProjectCaseStudyPage({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/work"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 transition-colors hover:text-slate-950 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to featured work
      </Link>

      {/* Header */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          {project.categories.map((cat) => (
            <Badge key={cat} tone="accent">
              {cat}
            </Badge>
          ))}
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            · {project.year} · {project.role}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
          {project.outcome}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <Button href={project.liveUrl} external size="md">
              Visit live site
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
          {project.githubUrl && (
            <Button href={project.githubUrl} external variant="secondary" size="md">
              <Github className="h-4 w-4" aria-hidden="true" />
              View source
            </Button>
          )}
          <Button href="/contact" variant="ghost" size="md">
            Build something similar
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </header>

      {/* Hero Screenshot */}
      <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-[#07090F] shadow-card-dark">
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover object-top"
            priority
          />
        </div>
      </div>

      {/* Problem & Solution */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Card className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-cyan-400">
            01 · The Problem
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            Operational bottlenecks
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {project.problem}
          </p>
        </Card>

        <Card className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-cyan-400">
            02 · My Solution
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            Focused architecture
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {project.solution}
          </p>
        </Card>
      </div>

      {/* Key Features */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Key Features
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {project.features.map((feature, idx) => (
            <div
              key={feature}
              className="flex items-start gap-3 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] p-4"
            >
              <MotionIcon3D size="xs" tone="emerald" floatDelay={idx * 0.2}>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              </MotionIcon3D>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {feature}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Used */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Tech Used
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {project.techBreakdown.map((item) => (
            <Card key={item.name} className="p-5">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                {item.name}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                {item.detail}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Screenshots */}
      {project.screenshots?.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Interface Preview
          </h2>
          <div className="mt-5 space-y-6">
            {project.screenshots.map((shot) => (
              <figure
                key={shot.caption}
                className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-[#0F1322]"
              >
                <div className="relative aspect-[16/10] w-full bg-[#07090F]">
                  <Image
                    src={shot.src}
                    alt={shot.caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="px-5 py-3 text-xs text-slate-600 dark:text-slate-400">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Result & What I Learned */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Card className="p-6 sm:p-8">
          <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
            <MotionIcon3D size="sm" tone="emerald">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </MotionIcon3D>
            <h2 className="font-display text-lg font-semibold">The Result</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {project.result}
          </p>
        </Card>

        <Card className="p-6 sm:p-8">
          <div className="flex items-center gap-3 text-amber-600 dark:text-amber-300">
            <MotionIcon3D size="sm" tone="amber" floatDelay={0.3}>
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
            </MotionIcon3D>
            <h2 className="font-display text-lg font-semibold">What I Learned</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {project.learned}
          </p>
        </Card>
      </div>

      {/* Next project & CTA */}
      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] glass-surface p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Next Case Study
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {nextProject.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {nextProject.subtitle}
          </p>
        </div>
        <Button href={`/projects/${nextProject.slug}`} size="md">
          Explore {nextProject.title}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}
