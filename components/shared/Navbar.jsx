"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/profile";
import Button from "@/components/ui/Button";
import ThemeToggle from "./ThemeToggle";

function getActiveNavId(pathname) {
  if (pathname.startsWith("/work") || pathname.startsWith("/projects")) {
    return "work";
  }
  const match = NAV_LINKS.find((item) => pathname.startsWith(item.href));
  return match ? match.id : null;
}

export default function Navbar() {
  const pathname = usePathname();
  const activeId = getActiveNavId(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/80 dark:border-white/[0.08] bg-white/80 dark:bg-[#07090F]/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <Link
            href="/"
            className="group inline-flex min-h-[44px] items-center gap-2.5 font-display text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100"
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

          {/* Desktop nav pills */}
          <div className="hidden items-center gap-1 rounded-full border border-slate-200/80 dark:border-white/[0.08] bg-slate-100/70 dark:bg-white/[0.03] p-1 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-slate-950 dark:text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-slate-200/80 dark:border-white/10 bg-white dark:bg-white/[0.1] shadow-sm"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="hidden md:block">
              <Button href="/contact" size="sm">
                Hire me
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-slate-800 dark:text-slate-100 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen animated mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-white/95 dark:bg-[#07090F]/95 px-6 pb-10 pt-24 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[52px] items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] font-display text-2xl font-semibold ${
                      activeId === item.id
                        ? "text-indigo-600 dark:text-cyan-400"
                        : "text-slate-900 dark:text-slate-100"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-5 w-5 text-slate-400"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {PROFILE.availabilityNote}
              </p>
              <Button
                href="/contact"
                size="lg"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Hire me — Let&apos;s talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
