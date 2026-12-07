import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Bricolage_Grotesque,
  DM_Sans,
  Literata,
  JetBrains_Mono,
} from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { AppProvider } from "@/lib/store";
import { Navbar } from "@/components/Navbar";
import { CelebrationModal } from "@/components/CelebrationModal";
import { BrandLoader } from "@/components/BrandLoader";
import { BrandCrestIcon } from "@/components/BrandLogo";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const uiFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ui",
});

const readingFont = Literata({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-reading",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "SolviQuest | Interactive Story-Driven Study Units & Live Quiz Arena",
  description:
    "Interactive global school learning platform offering free chapter-wise study units, XP rewards, scholar ranks, and live daily & monthly quizzes for Grade / Class 9-12.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${uiFont.variable} ${readingFont.variable} ${monoFont.variable}`}
    >
      <body className="min-h-screen flex flex-col text-slate-800 antialiased selection:bg-amber-200 selection:text-slate-900">
        <AppProvider>
          <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
          <BrandLoader />
          <Navbar />
          <CelebrationModal />
          <main className="flex-1 w-full max-w-[1920px] mx-auto px-3.5 pb-12 pt-5 sm:px-6 md:px-10 md:pb-16 md:pt-8 lg:px-16">
            {children}
          </main>

          {/* Global Legal & Educational Disclaimer Footer */}
          <footer className="w-full border-t border-slate-200/90 bg-white/90 pb-24 md:pb-8 pt-6 text-xs text-slate-500">
            <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-extrabold text-slate-800">
                  <BrandCrestIcon className="h-6 w-6 rounded-lg" />
                  <span>SolviQuest • Supplementary Self-Study &amp; Skill Practice Platform</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 font-bold text-slate-600">
                  <Link href="/terms#terms" className="hover:text-emerald-600 underline underline-offset-4">
                    Terms &amp; Disclaimer
                  </Link>
                  <Link href="/terms#privacy" className="hover:text-emerald-600">
                    Privacy Policy (DPDP Act)
                  </Link>
                  <Link href="/terms#refunds" className="hover:text-emerald-600">
                    Credit &amp; Refund Policy
                  </Link>
                  <Link href="/terms#grievance" className="hover:text-emerald-600">
                    Grievance &amp; Contact
                  </Link>
                  <Link href="/support" className="text-indigo-600 hover:text-indigo-800 underline underline-offset-4">
                    Raise Support Case
                  </Link>
                  <Link href="/studio" className="hover:text-emerald-600">
                    Academic Review Studio
                  </Link>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-400">
                <strong>Educational Disclaimer:</strong> SolviQuest is an independent supplementary self-study platform offering story-driven Hinglish conceptual lessons and quizzes. All lessons are provided for conceptual clarity on an &ldquo;as-is&rdquo; basis.
              </p>
            </div>
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
