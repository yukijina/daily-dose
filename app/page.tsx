import Link from "next/link";
import { HeroArt } from "@/components/HeroArt";
import { HomeRoutine } from "@/components/HomeRoutine";
import { HowItWorks } from "@/components/HowItWorks";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">Know what you take, and when.</h1>
          <p>
            Look up what common supplements are generally used for, then sort yours into a morning
            and evening routine.
          </p>
          <Link className="button" href="/discover">
            Browse supplements
          </Link>
        </div>
        <HeroArt />
      </section>

      <HowItWorks />
      <HomeRoutine />
    </main>
  );
}
