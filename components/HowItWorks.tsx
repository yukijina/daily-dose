import { CheckArt, LookUpArt, TimeArt } from "./StepArt";

const steps = [
  {
    title: "Look it up",
    text: "Search by name or purpose to see what a supplement is generally used for and what to check first.",
    points: ["Plain-language overview", "Typical timing and food notes", "Cautions to check first"],
    Art: LookUpArt,
  },
  {
    title: "Pick a time",
    text: "Choose Morning, Evening or both to add it to your routine. No account needed.",
    points: ["Morning list", "Evening list", "Saved in your browser"],
    Art: TimeArt,
  },
  {
    title: "Tick it off",
    text: "Mark each one as you take it. The ticks clear each day, so tomorrow starts fresh.",
    points: ["One tap to check off", "Ticks clear daily", "Your list stays in place"],
    Art: CheckArt,
  },
];

export function HowItWorks() {
  return (
    <section className="page-section" aria-labelledby="how-it-works-title">
      <div className="panel panel-tangerine">
        <div className="panel-heading">
          <span className="pill-label">How it works</span>
          <h2 id="how-it-works-title">Look it up. Pick a time. Tick it off.</h2>
        </div>
        <ol className="steps">
          {steps.map(({ title, text, points, Art }, index) => (
            <li key={title}>
              <Art />
              <h3>
                {index + 1}. {title}
              </h3>
              <p>{text}</p>
              <ul className="step-points">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
