"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  xs: "h-7 w-7 rounded-lg",
  sm: "h-10 w-10 rounded-xl",
  md: "h-12 w-12 rounded-2xl",
  lg: "h-14 w-14 rounded-2xl",
};

const TONE_CLASSES = {
  indigo: {
    base: "border-indigo-400/25 bg-transparent dark:border-indigo-500/40 dark:bg-indigo-950/60",
    face: "border-indigo-400/35 bg-transparent dark:bg-gradient-to-br dark:from-indigo-500/30 dark:via-slate-900/15 dark:to-cyan-400/25 dark:border-indigo-400/45 text-indigo-600 dark:text-cyan-300",
    glow: "shadow-[0_8px_20px_-8px_rgba(99,102,241,0.22)] dark:shadow-[0_12px_28px_-6px_rgba(99,102,241,0.55),0_4px_12px_-2px_rgba(34,211,238,0.35)]",
    shadowTint: "bg-transparent dark:bg-indigo-500/35",
  },
  emerald: {
    base: "border-emerald-400/25 bg-transparent dark:border-emerald-500/40 dark:bg-emerald-950/60",
    face: "border-emerald-400/35 bg-transparent dark:bg-gradient-to-br dark:from-emerald-500/30 dark:via-slate-900/15 dark:to-cyan-400/25 dark:border-emerald-400/45 text-emerald-600 dark:text-emerald-300",
    glow: "shadow-[0_8px_20px_-8px_rgba(16,185,129,0.22)] dark:shadow-[0_12px_28px_-6px_rgba(16,185,129,0.5),0_4px_12px_-2px_rgba(34,211,238,0.3)]",
    shadowTint: "bg-transparent dark:bg-emerald-500/35",
  },
  amber: {
    base: "border-amber-400/25 bg-transparent dark:border-amber-500/40 dark:bg-amber-950/50",
    face: "border-amber-400/35 bg-transparent dark:bg-gradient-to-br dark:from-amber-500/30 dark:via-slate-900/15 dark:to-orange-400/25 dark:border-amber-400/45 text-amber-600 dark:text-amber-300",
    glow: "shadow-[0_8px_20px_-8px_rgba(245,158,11,0.2)] dark:shadow-[0_12px_28px_-6px_rgba(245,158,11,0.45)]",
    shadowTint: "bg-transparent dark:bg-amber-500/30",
  },
};

export default function MotionIcon3D({
  children,
  size = "md",
  tone = "indigo",
  floatDelay = 0,
  animateIdle = true,
  className = "",
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 320, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 320, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [22, -22]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !ref.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const palette = TONE_CLASSES[tone] || TONE_CLASSES.indigo;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const isCompact = size === "xs";

  return (
    <motion.span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        shouldReduceMotion || !animateIdle
          ? undefined
          : {
              y: isCompact ? [-1.5, 1.5, -1.5] : [-3, 3, -3],
              rotateX: isCompact ? [4, -4, 4] : [8, -6, 8],
              rotateY: isCompact ? [-6, 6, -6] : [-10, 10, -10],
            }
      }
      transition={
        shouldReduceMotion || !animateIdle
          ? undefined
          : {
              duration: isCompact ? 3.8 : 4.6,
              delay: floatDelay,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
      whileHover={shouldReduceMotion ? undefined : { scale: 1.12, z: 12 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
      style={
        shouldReduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 650,
              transformStyle: "preserve-3d",
            }
      }
      className={cn(
        "group/icon relative inline-flex shrink-0 items-center justify-center select-none bg-transparent",
        sizeClass,
        className
      )}
    >
      {/* 1. Deep ambient shadow plate */}
      <span
        aria-hidden="true"
        style={
          shouldReduceMotion ? undefined : { transform: "translateZ(-10px)" }
        }
        className={cn(
          "pointer-events-none absolute inset-1 rounded-[inherit] blur-md opacity-70 transition-opacity duration-300 group-hover/icon:opacity-100",
          palette.shadowTint
        )}
      />

      {/* 2. Extruded 3D thickness slab */}
      <span
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : { transform: "translateZ(-3px) translateY(3px)" }
        }
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] border",
          palette.base
        )}
      />

      {/* 3. Glass prism front plate */}
      <span
        aria-hidden="true"
        style={
          shouldReduceMotion ? undefined : { transform: "translateZ(6px)" }
        }
        className={cn(
          "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] border dark:backdrop-blur-md transition-shadow duration-300",
          palette.face,
          palette.glow
        )}
      >
        {/* Top specular rim */}
        <span className="hidden dark:block absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />

        {/* Animated diagonal light sweep */}
        {!shouldReduceMotion && !isCompact && (
          <motion.span
            animate={{ x: ["-140%", "180%"] }}
            transition={{
              duration: 3.4,
              delay: floatDelay + 0.5,
              repeat: Infinity,
              repeatDelay: 2.2,
              ease: "easeInOut",
            }}
            className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-indigo-400/20 to-transparent dark:via-white/20"
          />
        )}
      </span>

      {/* 4. Extruded inner icon depth shadow */}
      <span
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : { transform: "translateZ(12px) translateY(1.5px)" }
        }
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20 dark:opacity-35 blur-[0.5px] text-indigo-950 dark:text-black"
      >
        {children}
      </span>

      {/* 5. Foreground floating 3D icon face */}
      <span
        style={
          shouldReduceMotion ? undefined : { transform: "translateZ(20px)" }
        }
        className={cn(
          "relative flex items-center justify-center drop-shadow-[0_2px_6px_rgba(99,102,241,0.28)] dark:drop-shadow-[0_2px_6px_rgba(34,211,238,0.35)]",
          tone === "emerald"
            ? "text-emerald-600 dark:text-emerald-300"
            : tone === "amber"
            ? "text-amber-600 dark:text-amber-300"
            : "text-indigo-600 dark:text-cyan-300"
        )}
      >
        {children}
      </span>
    </motion.span>
  );
}
