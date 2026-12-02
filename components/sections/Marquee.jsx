"use client";

import {
  Blocks,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Radio,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import MotionIcon3D from "@/components/ui/MotionIcon3D";

const TECH_ITEMS = [
  { name: "Next.js 14+", icon: Globe },
  { name: "React.js", icon: Cpu },
  { name: "Node.js", icon: Server },
  { name: "Express.js", icon: Terminal },
  { name: "MongoDB", icon: Database },
  { name: "Tailwind CSS", icon: Layers },
  { name: "Redux Toolkit", icon: Blocks },
  { name: "Zustand", icon: Braces },
  { name: "Socket.io", icon: Radio },
  { name: "Firebase", icon: Flame },
  { name: "Cloudinary", icon: Cloud },
  { name: "Jest & Postman", icon: ShieldCheck },
  { name: "GitHub Actions", icon: GitBranch },
  { name: "JavaScript", icon: Code2 },
];

function MarqueeItem({ item, index }) {
  const Icon = item.icon;
  return (
    <div className="flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200/80 dark:border-white/[0.08] bg-white/75 dark:bg-white/[0.03] py-1.5 pl-2 pr-4 text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm">
      <MotionIcon3D
        size="xs"
        floatDelay={(index % 7) * 0.25}
        className="rounded-full"
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      </MotionIcon3D>
      <span>{item.name}</span>
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative mt-14 w-full overflow-hidden border-y border-slate-200/70 dark:border-white/[0.06] bg-slate-100/40 dark:bg-white/[0.015] py-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f8fafc] dark:from-[#07090F] to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f8fafc] dark:from-[#07090F] to-transparent sm:w-24"
      />

      {/* Animated ticker for standard motion preference */}
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused] motion-reduce:hidden">
        {[...TECH_ITEMS, ...TECH_ITEMS].map((item, idx) => (
          <MarqueeItem key={`${item.name}-${idx}`} item={item} index={idx} />
        ))}
      </div>

      {/* Static accessible grid for prefers-reduced-motion */}
      <div className="hidden flex-wrap justify-center gap-3 px-4 motion-reduce:flex">
        {TECH_ITEMS.map((item, idx) => (
          <MarqueeItem key={item.name} item={item} index={idx} />
        ))}
      </div>
    </div>
  );
}
