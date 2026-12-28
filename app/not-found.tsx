import type { Metadata } from "next";
import Link from "next/link";
import { NotFoundArt } from "@/components/NotFoundArt";

export const metadata: Metadata = {
  title: "Page not found | Daily Dose",
  description: "This page doesn’t exist or may have moved.",
};

export default function NotFound() {
  return (
    <main id="main" className="hero" tabIndex={-1}>
      <div className="hero-panel">
        <NotFoundArt />
        <div className="hero-copy">
          <p className="pill-label">Page not found</p>
          <h1>This page isn’t in our routine.</h1>
          <p>The link may be out of date, or the address may have a typo.</p>
          <div className="hero-actions">
            <Link className="button" href="/">
              Go to the home page
            </Link>
            <Link className="button button-outline" href="/discover">
              Browse supplements
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
