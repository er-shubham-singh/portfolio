"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Code2, MessageSquare, PenTool, Rocket } from "lucide-react";
import { PROCESS_STEPS } from "@/data/services";
import Card from "@/components/ui/Card";
import MotionIcon3D from "@/components/ui/MotionIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const STEP_ICONS = [MessageSquare, PenTool, Code2, Rocket];

export default function Process({ hideHeading = false }) {
  const timelineRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      className="scroll-mt-20 border-b border-slate-200/70 bg-indigo-50/55 py-12 dark:border-white/[0.06] dark:bg-[#0B101F]/85 md:border-b-0 md:bg-transparent md:dark:bg-transparent sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {!hideHeading && (
          <SectionHeading
            eyebrow="Process"
            title="Predictable execution, from first brief to launch."
            description="Four transparent stages so you always know what is being built, why, and when it ships."
          />
        )}

        <div
          ref={timelineRef}
          className={
            hideHeading
              ? "relative pl-0 sm:pl-12"
              : "relative mt-10 pl-0 sm:mt-12 sm:pl-12"
          }
        >
          {/* Background track (desktop/tablet) */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute bottom-4 left-5 top-4 w-0.5 rounded-full bg-slate-200 dark:bg-white/10"
          />

          {/* Scroll-driven animated progress line (desktop/tablet) */}
          <motion.div
            aria-hidden="true"
            style={
              shouldReduceMotion
                ? { scaleY: 1, originY: 0 }
                : { scaleY: lineScaleY, originY: 0 }
            }
            className="hidden sm:block absolute bottom-4 left-5 top-4 w-0.5 rounded-full bg-brand-gradient"
          />

          <div className="space-y-4 sm:space-y-6">
            {PROCESS_STEPS.map((item, index) => {
              const StepIcon = STEP_ICONS[index] || Rocket;
              return (
                <Reveal key={item.step} delay={index * 0.06} className="relative">
                  {/* Timeline node on desktop/tablet */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex absolute -left-10 top-6 h-7 w-7 items-center justify-center rounded-full border border-indigo-500/40 bg-white dark:bg-[#0F1322] text-[10px] font-bold text-indigo-600 dark:text-cyan-400 shadow-sm"
                  >
                    {index + 1}
                  </div>

                  <Card className="p-4 sm:p-7">
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <MotionIcon3D size="md" floatDelay={index * 0.35}>
                        <StepIcon className="h-5 w-5" aria-hidden="true" />
                      </MotionIcon3D>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                          <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-cyan-400">
                            STEP {item.step}
                          </span>
                          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100 sm:text-xl">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-2.5 sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
