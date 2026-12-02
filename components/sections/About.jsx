import Image from "next/image";
import { Briefcase, Check, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import MotionIcon3D from "@/components/ui/MotionIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About({ hideHeading = false }) {
  return (
    <section id="about" className="scroll-mt-20">
      {/* Top container: Portrait + Story & Working Style */}
      <div className="border-b border-slate-200/70 bg-indigo-50/55 py-12 dark:border-white/[0.06] dark:bg-[#0B101E]/85 md:border-b-0 md:bg-transparent md:dark:bg-transparent sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {!hideHeading && (
            <SectionHeading
              eyebrow="About Me"
              title={PROFILE.about.heading}
            />
          )}

          <div
            className={
              hideHeading
                ? "grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
                : "mt-10 grid grid-cols-1 items-center gap-8 sm:mt-12 lg:grid-cols-12 lg:gap-10"
            }
          >
          {/* Portrait card */}
          <Reveal className="min-w-0 lg:col-span-4">
            <div className="relative rounded-2xl bg-gradient-to-b from-indigo-400/50 via-cyan-400/30 to-transparent p-[1px] shadow-glow">
              <div className="overflow-hidden rounded-2xl bg-white dark:bg-[#0F1322] p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0B0E17]">
                  <Image
                    src="/image.png"
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F]/80 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/15 bg-[#07090F]/75 px-3.5 py-2.5 backdrop-blur-md">
                    <p className="font-display text-sm font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="text-[11px] text-cyan-300">
                      {PROFILE.role}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between px-1 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                    <MapPin
                      className="h-3.5 w-3.5 text-indigo-500 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    {PROFILE.location}
                  </span>
                  <span>B.E. CSE · 2025</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Story & Working Principles */}
          <div className="min-w-0 space-y-8 lg:col-span-8">
            <Reveal delay={0.05} className="space-y-4">
              {PROFILE.about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
                What working with me looks like
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {PROFILE.about.highlights.map((item, idx) => (
                  <Card key={item.title} className="p-4 sm:p-5">
                    <div className="flex items-center gap-2.5 text-slate-900 dark:text-slate-100">
                      <MotionIcon3D
                        size="xs"
                        tone="emerald"
                        floatDelay={idx * 0.25}
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </MotionIcon3D>
                      <h4 className="font-display text-sm font-semibold">
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </Card>
                ))}
              </div>
            </Reveal>
          </div>
          </div>
        </div>
      </div>

      {/* Separate Full-Width Experience Section */}
      <div className="border-b border-slate-200/80 bg-slate-100/85 py-12 dark:border-white/[0.08] dark:bg-[#0E1424]/90 md:border-b-0 md:bg-transparent md:dark:bg-transparent sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="md:border-t md:border-slate-200/80 md:dark:border-white/[0.08] md:pt-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Experience"
              title="Where I've built & shipped production code."
              description="Full stack engineering across agency divisions, client SaaS platforms, and e-commerce builds."
            />
            <Badge className="w-fit gap-2 py-1.5">
              <GraduationCap
                className="h-3.5 w-3.5 text-indigo-500 dark:text-cyan-400"
                aria-hidden="true"
              />
              <span>B.E. Computer Science (2025)</span>
            </Badge>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
            {PROFILE.about.experience.map((exp, idx) => (
              <Reveal key={`${exp.company}-${exp.period}`} delay={idx * 0.06} className="min-w-0">
                <Card className="flex h-full flex-col justify-between p-4 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <MotionIcon3D
                        size="sm"
                        tone={exp.current ? "emerald" : "indigo"}
                        floatDelay={idx * 0.3}
                      >
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                      </MotionIcon3D>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                          exp.current
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            : "border-slate-200/80 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {exp.current && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        )}
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-indigo-600 dark:text-cyan-400">
                      {exp.company} · {exp.location}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                      {exp.summary}
                    </p>
                  </div>

                  {exp.highlights?.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-slate-200/70 dark:border-white/[0.07] pt-4 text-xs text-slate-600 dark:text-slate-400">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </Reveal>
            ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
