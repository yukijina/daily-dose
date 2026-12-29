import Link from "next/link";
import { Faq } from "@/components/Faq";
import { HeroArt } from "@/components/HeroArt";
import { HomeRoutine } from "@/components/HomeRoutine";
import { HowItWorks } from "@/components/HowItWorks";
import { Newsletter } from "@/components/Newsletter";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-panel">
          <HeroArt />
          <div className="hero-copy">
            <h1 id="hero-title">Know what you take, and when.</h1>
            <p>
              One place for common supplement info, morning and evening routines, and daily
              check-offs.
            </p>
          </div>
        </div>
      </section>

      <section className="intro" aria-labelledby="intro-title">
        <h2 id="intro-title">Where clarity meets your daily routine.</h2>
        <div className="intro-copy">
          <p>
            Look up what common supplements are generally used for, what to check before taking them,
            and how people typically time them across the day.
          </p>
          <p>Then sort yours into a morning and evening routine. No account needed.</p>
          <Link className="button" href="/discover">
            Browse supplements
          </Link>
        </div>
      </section>

      <HomeRoutine />
      <HowItWorks />
      <Faq />
      <Newsletter />
    </main>
  );
}
