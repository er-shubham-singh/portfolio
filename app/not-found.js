import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import Button from "@/components/ui/Button";
import MotionIcon3D from "@/components/ui/MotionIcon3D";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="mb-6">
        <MotionIcon3D size="lg">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </MotionIcon3D>
      </div>
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500 dark:text-cyan-400">
        404 — Route not found
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-base text-slate-600 dark:text-slate-400">
        The link may be outdated or moved. Head back home to explore featured
        projects, services, or get in touch.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button href="/" size="md">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Button>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
        >
          Contact Shubham
        </Link>
      </div>
    </section>
  );
}
