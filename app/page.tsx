import { Catalog } from "@/components/Catalog";
import { HeroArt } from "@/components/HeroArt";
import { Routine } from "@/components/Routine";
import { RoutineLink } from "@/components/RoutineLink";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <a className="wordmark" href="#top">
          Daily Dose
        </a>
        <nav aria-label="Main">
          <a href="#discover">Discover</a>
          <RoutineLink />
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Know what you take, and when.</h1>
            <p>
              Look up what common supplements are generally used for, then sort yours into a morning
              and evening routine.
            </p>
            <a className="button" href="#discover">
              Browse supplements
            </a>
          </div>
          <HeroArt />
        </section>

        <div className="workspace">
          <Catalog />
          <Routine />
        </div>
      </main>

      <footer className="site-footer">
        <p>
          <strong>General information, not medical advice.</strong> Check with a doctor or pharmacist
          before starting a supplement, especially if you are pregnant, have a health condition or
          take medicine.
        </p>
        <p>Your routine is saved only in this browser.</p>
      </footer>
    </>
  );
}
