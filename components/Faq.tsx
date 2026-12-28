const questions = [
  {
    question: "Do I need an account to save my routine?",
    answer:
      "No. Your morning and evening routine is saved in this browser, so you can open it any time without signing in.",
  },
  {
    question: "What happens to my ticks at the end of the day?",
    answer: "They clear each day, so your list starts fresh. The supplements you added stay in place.",
  },
  {
    question: "Can I add a supplement to both morning and evening?",
    answer: "Yes. Choose Morning, Evening or both on any supplement to match how you take it.",
  },
  {
    question: "Is Daily Dose medical advice?",
    answer:
      "No, it is general information only. Check with a doctor or pharmacist before starting a supplement, especially if you are pregnant, have a health condition or take medicine.",
  },
];

export function Faq() {
  return (
    <section className="page-section" aria-labelledby="faq-title">
      <div className="panel panel-salmon faq">
        <span className="pill-label">FAQs</span>
        <div>
          <h2 id="faq-title">You’ve got questions, we’ve got answers</h2>
          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>
                  {question}
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
