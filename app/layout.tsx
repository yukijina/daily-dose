import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One, Instrument_Sans, Red_Hat_Display } from "next/font/google";
import Link from "next/link";
import { RoutineLink } from "@/components/RoutineLink";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";

const display = Bagel_Fat_One({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const headline = Red_Hat_Display({ subsets: ["latin"], variable: "--font-headline" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Daily Dose: explore supplements and plan your routine",
  description:
    "Look up what common dietary supplements are generally used for, then sort yours into a morning and evening routine.",
};

export const viewport: Viewport = { themeColor: "#FFFAF7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${headline.variable} ${body.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>

        <header className="site-header">
          <Link className="wordmark" href="/">
            Daily Dose
          </Link>
          <SiteNav>
            <Link href="/discover">Discover</Link>
            <Link href="/foods">Foods</Link>
            <Link href="/pairings">Pairings</Link>
            <Link href="/articles">Articles</Link>
            <Link href="/quiz">Quiz</Link>
            <RoutineLink />
          </SiteNav>
          <Link className="button button-outline" href="/discover">
            Browse supplements
          </Link>
        </header>

        {children}

        <footer className="site-footer">
          <div className="footer-inner">
            <div className="footer-note">
              <p>
                <strong>General information, not medical advice.</strong> Check with a doctor or
                pharmacist before starting a supplement, especially if you are pregnant, have a
                health condition or take medicine.
              </p>
              <p>Your routine is saved only in this browser.</p>
            </div>
            <nav aria-label="Footer">
              <Link href="/discover">Discover</Link>
              <Link href="/foods">Foods</Link>
              <Link href="/pairings">Pairings</Link>
              <Link href="/articles">Articles</Link>
              <Link href="/quiz">Quiz</Link>
              <RoutineLink />
            </nav>
            <p className="footer-wordmark" aria-hidden="true">
              daily dose
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
