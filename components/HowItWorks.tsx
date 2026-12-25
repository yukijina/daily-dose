const steps = [
  {
    title: "Look it up",
    text: "Search by name or purpose to see what a supplement is generally used for and what to check first.",
  },
  {
    title: "Pick a time",
    text: "Choose Morning, Evening or both to add it to your routine. No account needed.",
  },
  {
    title: "Tick it off",
    text: "Mark each one as you take it. The ticks clear each day, so tomorrow starts fresh.",
  },
];

export function HowItWorks() {
  return (
    <section className="page-section how-it-works" aria-labelledby="how-it-works-title">
      <h2 id="how-it-works-title">How it works</h2>
      <ol className="steps">
        {steps.map(({ title, text }, index) => (
          <li key={title}>
            <span className="step-number" aria-hidden="true">
              {index + 1}
            </span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
