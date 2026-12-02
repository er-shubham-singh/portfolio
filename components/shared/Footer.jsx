import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/profile";
import MotionIcon3D from "@/components/ui/MotionIcon3D";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 dark:border-white/[0.08] bg-slate-50/70 dark:bg-[#07090F]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display text-base font-semibold text-slate-900 dark:text-slate-100"
          >
            <span className="relative h-8 w-8 overflow-hidden rounded-xl border border-indigo-400/40 bg-[#07090F] shadow-glow">
              <Image
                src="/image.png"
                alt={PROFILE.name}
                fill
                sizes="32px"
                className="object-cover object-top"
              />
            </span>
            <span>{PROFILE.name}</span>
          </Link>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            {PROFILE.availabilityNote}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-sm text-slate-600 dark:text-slate-400 transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center"
          >
            <MotionIcon3D size="sm" floatDelay={0}>
              <Github className="h-4 w-4" aria-hidden="true" />
            </MotionIcon3D>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center"
          >
            <MotionIcon3D size="sm" floatDelay={0.3}>
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </MotionIcon3D>
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Shubham Singh"
            className="inline-flex h-11 w-11 items-center justify-center"
          >
            <MotionIcon3D size="sm" floatDelay={0.6}>
              <Mail className="h-4 w-4" aria-hidden="true" />
            </MotionIcon3D>
          </a>
        </div>
      </div>

      <div className="border-t border-slate-200/70 dark:border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {currentYear} {PROFILE.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
          <p>Fast, accessible web apps &amp; business panels.</p>
        </div>
      </div>
    </footer>
  );
}
