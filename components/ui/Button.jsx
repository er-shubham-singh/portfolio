"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-brand-gradient text-white shadow-glow hover:brightness-110 border border-white/15",
  secondary:
    "glass-surface text-slate-900 dark:text-slate-100 hover:border-indigo-400/50 dark:hover:border-indigo-400/40 hover:bg-slate-900/5 dark:hover:bg-white/[0.06]",
  ghost:
    "text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/[0.05]",
};

const SIZES = {
  sm: "min-h-[44px] px-4 py-2 text-sm rounded-xl",
  md: "min-h-[44px] px-5 py-2.5 text-sm font-medium rounded-xl",
  lg: "min-h-[48px] px-6 py-3 text-base font-medium rounded-2xl",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  external = false,
  download,
  magnetic = true,
  className = "",
  ...props
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  const handleMouseMove = (e) => {
    if (!magnetic || shouldReduceMotion || !ref.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseClasses = cn(
    "relative inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:opacity-50 disabled:pointer-events-none",
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className
  );

  const motionProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: shouldReduceMotion ? undefined : { x: springX, y: springY },
    whileTap: shouldReduceMotion ? undefined : { scale: 0.98 },
    className: baseClasses,
  };

  if (href) {
    if (external || download || href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <motion.a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          download={download}
          {...motionProps}
          {...props}
        >
          {children}
        </motion.a>
      );
    }
    return (
      <Link href={href} legacyBehavior passHref>
        <motion.a {...motionProps} {...props}>
          {children}
        </motion.a>
      </Link>
    );
  }

  return (
    <motion.button type={props.type || "button"} {...motionProps} {...props}>
      {children}
    </motion.button>
  );
}
