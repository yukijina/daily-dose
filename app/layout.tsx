import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Shrikhand } from "next/font/google";
import Link from "next/link";
import { RoutineLink } from "@/components/RoutineLink";
import "./globals.css";

const display = Shrikhand({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Daily Dose: explore supplements and plan your routine",
  description:
    "Look up what common dietary supplements are generally used for, then sort yours into a morning and evening routine.",
};

export const viewport: Viewport = { themeColor: "#FFE7F0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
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
          <nav aria-label="Main">
            <Link href="/discover">Discover</Link>
            <Link href="/articles">Articles</Link>
            <RoutineLink />
          </nav>
        </header>

        {children}

        <footer className="site-footer">
          <p>
            <strong>General information, not medical advice.</strong> Check with a doctor or
            pharmacist before starting a supplement, especially if you are pregnant, have a health
            condition or take medicine.
          </p>
          <p>Your routine is saved only in this browser.</p>
        </footer>
      </body>
    </html>
  );
}
