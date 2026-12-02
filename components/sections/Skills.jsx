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
  HardDrive,
  KeyRound,
  Layers,
  Mail,
  Radio,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { SKILL_GROUPS } from "@/data/services";
import Card from "@/components/ui/Card";
import MotionIcon3D from "@/components/ui/MotionIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const GROUP_ICONS = {
  "Frontend & 3D": Code2,
  "Backend & AI": Server,
  "Database & Media": Database,
  "Growth, Ops & DevOps": Wrench,
};

const SKILL_ICONS = {
  "Next.js": Globe,
  "React.js": Cpu,
  "JavaScript (ES6+)": Braces,
  "Redux Toolkit": Blocks,
  Zustand: Layers,
  "Tailwind CSS": Sparkles,
  "Framer Motion": Sparkles,
  "Three.js / 3D Web": Globe,
  "Node.js": Server,
  "Express.js": Terminal,
  "RESTful APIs": Braces,
  "Socket.io": Radio,
  "WhatsApp AI Bots": Mail,
  "JWT & MFA Auth": KeyRound,
  "Brevo / Nodemailer": Mail,
  MongoDB: Database,
  "MongoDB Atlas": Cloud,
  Mongoose: HardDrive,
  Firebase: Flame,
  "Cloudinary Media": Cloud,
  "Technical SEO": Search,
  "Amazon / Flipkart Ops": Globe,
  "GitHub Actions CI/CD": GitBranch,
  "Vercel & Render": Globe,
  "Hostinger VPS & AWS": Server,
  Postman: Terminal,
  Jest: ShieldCheck,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-cyan-200/50 bg-cyan-50/50 py-12 dark:border-cyan-500/10 dark:bg-[#0A111D]/85 md:border-b-0 md:bg-transparent md:dark:bg-transparent sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Production tools I ship with daily."
          description="Focused, battle-tested technologies across frontend architecture, Node.js APIs, MongoDB schemas, and CI/CD."
        />

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
          {SKILL_GROUPS.map((group, index) => {
            const GroupIcon = GROUP_ICONS[group.group] || Braces;
            return (
              <Reveal key={group.group} delay={index * 0.05}>
                <Card className="flex h-full flex-col justify-between p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 dark:border-white/[0.07] pb-3">
                    <div className="flex items-center gap-3">
                      <MotionIcon3D
                        size="sm"
                        floatDelay={index * 0.3}
                        className="h-9 w-9 rounded-xl"
                      >
                        <GroupIcon className="h-4 w-4" aria-hidden="true" />
                      </MotionIcon3D>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                        {group.group}
                      </h3>
                    </div>
                    <span className="rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {group.items.length} tools
                    </span>
                  </div>

                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const SkillIcon = SKILL_ICONS[skill] || Braces;
                      return (
                        <li
                          key={skill}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 dark:border-white/[0.08] bg-slate-50/90 dark:bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors hover:border-indigo-400/45 hover:text-slate-950 dark:hover:text-white"
                        >
                          <SkillIcon
                            className="h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-cyan-400"
                            aria-hidden="true"
                          />
                          <span>{skill}</span>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
