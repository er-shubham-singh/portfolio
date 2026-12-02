"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Layers,
  MapPin,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import CountUp from "@/components/ui/CountUp";
import MotionIcon3D from "@/components/ui/MotionIcon3D";
import Marquee from "@/components/sections/Marquee";

const HEADLINE_WORDS = [
  "Web",
  "apps",
  "and",
  "business",
  "panels",
  "built",
  "for",
  "speed.",
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [orbOffset, setOrbOffset] = useState({ x: 0, y: 0 });

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 220, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 220, damping: 24 });
  const rotateX = useTransform(smoothTiltY, [-1, 1], [4, -4]);
  const rotateY = useTransform(smoothTiltX, [-1, 1], [-5, 5]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setOrbOffset({ x: nx * 24, y: ny * 24 });
    tiltX.set(nx);
    tiltY.set(ny);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden pb-6 pt-10 sm:pt-16 lg:pt-20"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[-40px] -z-10 h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-indigo-500/20 via-cyan-400/12 to-transparent blur-3xl transition-transform duration-300 ease-out sm:h-[520px] sm:w-[520px]"
        style={
          shouldReduceMotion
            ? undefined
            : {
                transform: `translate3d(${orbOffset.x}px, ${orbOffset.y}px, 0)`,
              }
        }
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Copy, CTAs & Glass Stat Tiles */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="emerald" className="py-1.5">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{PROFILE.availability}</span>
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                <MapPin
                  className="h-3.5 w-3.5 text-indigo-500 dark:text-cyan-400"
                  aria-hidden="true"
                />
                {PROFILE.availabilityNote}
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.03em] text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
              {HEADLINE_WORDS.map((word, index) => {
                const isHighlight = word === "speed." || word === "panels";
                if (shouldReduceMotion) {
                  return (
                    <span
                      key={`${word}-${index}`}
                      className={`mr-3 inline-block ${
                        isHighlight ? "text-gradient" : ""
                      }`}
                    >
                      {word}
                    </span>
                  );
                }
                return (
                  <motion.span
                    key={`${word}-${index}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: index * 0.045,
                      ease: [0.21, 0.47, 0.32, 0.98],
                    }}
                    className={`mr-3 inline-block ${
                      isHighlight ? "text-gradient" : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl">
              {PROFILE.pitch}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="h-4 w-4 text-indigo-500 dark:text-cyan-400"
                  aria-hidden="true"
                />
                {PROFILE.title}
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/work" size="lg">
                View my work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Let&apos;s talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            {/* Frosted glass stats tiles */}
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="relative overflow-hidden rounded-2xl glass-surface p-3.5 sm:p-4"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent"
                  />
                  <div className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-slate-600 dark:text-slate-400 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Background-removed portrait cutout directly on Hero */}
          <div className="lg:col-span-5">
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotateX, rotateY, transformPerspective: 1100 }
              }
              className="relative mx-auto max-w-[400px] lg:max-w-none"
            >
              {/* Cutout portrait with transparent background and soft bottom fade */}
              <div className="relative aspect-[4/5] w-full">
                <div
                  className="relative h-full w-full"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 80%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to bottom, black 80%, transparent 100%)",
                  }}
                >
                  <Image
                    src="/hero-cutout.png"
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 440px"
                    className="object-contain object-bottom drop-shadow-[0_24px_40px_rgba(15,23,42,0.18)] dark:drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
                  />
                </div>

                {/* Bottom frosted identity bar */}
                <div className="absolute bottom-2 left-3 right-3 z-20 flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 dark:border-white/15 bg-white/85 dark:bg-[#07090F]/80 px-4 py-3 shadow-lg backdrop-blur-xl">
                  <div>
                    <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      {PROFILE.name}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      {PROFILE.role} · {PROFILE.location}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Available
                  </span>
                </div>
              </div>

              {/* Floating 3D badge top-left */}
              <motion.div
                animate={
                  shouldReduceMotion ? undefined : { y: [-4, 4, -4] }
                }
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-2 top-8 z-20 hidden items-center gap-2.5 rounded-2xl border border-slate-200/80 dark:border-white/15 bg-white/90 dark:bg-[#0B0F1D]/85 px-3.5 py-2 text-xs shadow-xl backdrop-blur-xl sm:flex lg:-left-6"
              >
                <MotionIcon3D size="sm">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </MotionIcon3D>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    Full Stack
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Next.js · MERN
                  </p>
                </div>
              </motion.div>

              {/* Floating 3D badge top-right */}
              <motion.div
                animate={
                  shouldReduceMotion ? undefined : { y: [4, -4, 4] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-2 top-24 z-20 hidden items-center gap-2.5 rounded-2xl border border-slate-200/80 dark:border-white/15 bg-white/90 dark:bg-[#0B0F1D]/85 px-3.5 py-2 text-xs shadow-xl backdrop-blur-xl sm:flex lg:-right-5"
              >
                <MotionIcon3D size="sm" tone="emerald">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </MotionIcon3D>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    95+ Vitals
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Fast Delivery
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Tech stack marquee */}
      <Marquee />
    </section>
  );
}
