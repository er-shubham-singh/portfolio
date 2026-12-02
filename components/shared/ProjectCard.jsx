"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export default function ProjectCard({ project, index = 0 }) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !containerRef.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={containerRef}
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        shouldReduceMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 1000 }
      }
      className="h-full w-full min-w-0 transition-transform duration-200 hover:-translate-y-1"
    >
      <Card className="flex h-full flex-col p-3.5 sm:p-6">
        {/* Screenshot preview */}
        <Link
          href={`/projects/${project.slug}`}
          className="group/img relative block aspect-[16/9] sm:aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-[#07090F]"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
            priority={index < 2}
          />
          <div className="absolute right-2.5 top-2.5 flex gap-1.5 sm:right-3 sm:top-3">
            {project.categories.slice(0, 2).map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-white/15 bg-[#07090F]/80 px-2 py-0.5 text-[10px] font-medium text-slate-200 backdrop-blur-md sm:px-2.5 sm:text-[11px]"
              >
                {cat}
              </span>
            ))}
          </div>
        </Link>

        {/* Content */}
        <div className="mt-3.5 flex flex-1 flex-col sm:mt-5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link
                href={`/projects/${project.slug}`}
                className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 transition-colors hover:text-indigo-500 dark:hover:text-cyan-400 sm:text-xl"
              >
                {project.title}
              </Link>
              <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
                {project.subtitle}
              </p>
            </div>
            <span className="shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
              {project.year}
            </span>
          </div>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-3 sm:line-clamp-none sm:text-sm">
            {project.outcome}
          </p>

          {/* Tech tags (capped to 3 on compact mobile view) */}
          <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
            {project.tech.map((item, techIdx) => (
              <Badge
                key={item}
                className={`px-2 py-0.5 text-[10px] sm:px-2.5 sm:text-[11px] ${
                  techIdx >= 3 ? "hidden sm:inline-flex" : ""
                }`}
              >
                {item}
              </Badge>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 dark:border-white/[0.08] pt-3 sm:mt-6 sm:gap-3 sm:pt-4">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-cyan-400 transition-colors hover:text-indigo-500 dark:hover:text-cyan-300 sm:gap-1.5 sm:text-sm"
            >
              <span>Read case study</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live site for ${project.title}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.04] px-3 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-indigo-400/50 hover:text-indigo-600 dark:hover:text-white sm:px-3.5"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open GitHub repository for ${project.title}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.04] px-3 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-indigo-400/50 hover:text-indigo-600 dark:hover:text-white sm:px-3.5"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.article>
  );
}
