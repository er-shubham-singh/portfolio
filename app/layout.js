import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { PROFILE } from "@/data/profile";
import ThemeProvider from "@/components/shared/ThemeProvider";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role} | Next.js, React, Node.js`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.pitch,
  keywords: [
    "Shubham Singh",
    "Full Stack Developer",
    "Freelance Full Stack Developer India",
    "Next.js Developer",
    "React Developer",
    "MERN Stack Developer",
    "Dehradun Web Developer",
    "Business Dashboards",
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.siteUrl,
    siteName: `${PROFILE.name} Portfolio`,
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.pitch,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.pitch,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.role,
    url: PROFILE.siteUrl,
    email: PROFILE.email,
    worksFor: {
      "@type": "Organization",
      name: "CoreCodeX",
      url: PROFILE.corecodexUrl,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dehradun",
      addressRegion: "Uttarakhand",
      addressCountry: "IN",
    },
    sameAs: [PROFILE.github, PROFILE.linkedin].filter(
      (url) => url && url !== "https://github.com/" && url !== "https://linkedin.com/"
    ),
    knowsAbout: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JavaScript",
      "RESTful APIs",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-indigo-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
          >
            Skip to content
          </a>
          <div className="relative flex min-h-screen flex-col">
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-30 bg-aurora-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-20 bg-grid-pattern opacity-80"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 bg-noise"
            />
            <Navbar />
            <main id="main-content" className="flex-1 overflow-x-clip">
              {children}
            </main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
