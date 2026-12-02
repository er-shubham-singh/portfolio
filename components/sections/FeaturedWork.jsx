"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, SlidersHorizontal, X } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/shared/ProjectCard";

export default function FeaturedWork({ hideHeading = false }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [draftCategory, setDraftCategory] = useState("All");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) =>
          project.categories.includes(selectedCategory)
        );

  useEffect(() => {
    if (mobileFilterOpen) {
      setDraftCategory(selectedCategory);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileFilterOpen, selectedCategory]);

  const handleOpenMobileFilter = () => {
    setDraftCategory(selectedCategory);
    setMobileFilterOpen(true);
  };

  const handleCancel = () => {
    setDraftCategory(selectedCategory);
    setMobileFilterOpen(false);
  };

  const handleApply = () => {
    setSelectedCategory(draftCategory);
    setMobileFilterOpen(false);
  };

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-slate-200/70 bg-indigo-50/55 py-10 dark:border-white/[0.06] dark:bg-[#0B101F]/85 md:border-b-0 md:bg-transparent md:dark:bg-transparent sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {!hideHeading && (
            <SectionHeading
              eyebrow="Featured Work"
              title="Products & panels built for real operations."
              description="Every project pairs clear product architecture with fast interfaces. Open any card for the full problem-to-launch breakdown."
            />
          )}

          {/* Mobile compact filter trigger */}
          <div className="flex items-center justify-between gap-3 md:hidden">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Showing{" "}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {filteredProjects.length}
              </span>{" "}
              {selectedCategory === "All" ? "projects" : `${selectedCategory} projects`}
            </p>
            <button
              type="button"
              onClick={handleOpenMobileFilter}
              aria-label="Open project filters"
              aria-expanded={mobileFilterOpen}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-white/[0.05] px-4 py-2 text-sm font-medium text-slate-800 dark:text-slate-100 shadow-sm transition-colors hover:border-indigo-400/50"
            >
              <SlidersHorizontal
                className="h-4 w-4 text-indigo-500 dark:text-cyan-400"
                aria-hidden="true"
              />
              <span>Filter</span>
              {selectedCategory !== "All" && (
                <span className="rounded-full bg-indigo-500/15 px-2 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-cyan-300">
                  {selectedCategory}
                </span>
              )}
            </button>
          </div>

          {/* Desktop inline filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by type"
            className="hidden flex-wrap gap-2 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-100/70 dark:bg-white/[0.03] p-1.5 md:flex"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "text-slate-950 dark:text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={
                        shouldReduceMotion ? undefined : "project-filter-pill"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-white/[0.1] shadow-sm"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>

      {/* Mobile half-screen bottom sheet filter */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div
            className="fixed inset-0 z-50 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-filter-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleCancel}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Bottom half-screen sheet */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
              animate={shouldReduceMotion ? { opacity: 1 } : { y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="absolute inset-x-0 bottom-0 flex min-h-[48vh] max-h-[65vh] flex-col justify-between rounded-t-3xl border-t border-slate-200 dark:border-white/15 bg-white dark:bg-[#0F1322] px-5 pb-6 pt-3 shadow-2xl"
            >
              <div>
                {/* Grabber handle */}
                <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300 dark:bg-white/20" />

                {/* Header with Close button */}
                <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-3.5">
                  <div>
                    <h2
                      id="mobile-filter-title"
                      className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100"
                    >
                      Filter Projects
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Choose a project category
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCancel}
                    aria-label="Close filter drawer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Filter options */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 overflow-y-auto py-1">
                  {PROJECT_CATEGORIES.map((category) => {
                    const active = draftCategory === category;
                    const count =
                      category === "All"
                        ? PROJECTS.length
                        : PROJECTS.filter((p) => p.categories.includes(category))
                            .length;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setDraftCategory(category)}
                        className={`flex min-h-[46px] items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                          active
                            ? "border-indigo-500 bg-indigo-500/12 text-indigo-600 dark:border-cyan-400 dark:bg-cyan-400/10 dark:text-cyan-300"
                            : "border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        <span>
                          {category}{" "}
                          <span className="text-xs opacity-70">({count})</span>
                        </span>
                        {active && (
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footer with Cancel & Apply */}
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200/80 dark:border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-white/[0.05] px-4 text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleApply}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-brand-gradient px-4 text-sm font-semibold text-white shadow-glow"
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
