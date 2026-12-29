"use client";

import { useRef, useState, type FormEvent } from "react";

function getError({ validity }: HTMLInputElement) {
  if (validity.valueMissing) return "Enter your email address.";
  if (!validity.valid) return "Enter a valid email address, like name@example.com.";
  return "";
}

export function Newsletter() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = inputRef.current;
    if (!input) return;

    const nextError = getError(input);
    setError(nextError);
    setSubmitted(!nextError);
    if (nextError) input.focus();
    // TODO: send input.value to a newsletter service, then replace the message below.
  }

  function clearMessages() {
    setError("");
    setSubmitted(false);
  }

  return (
    <section className="page-section" aria-labelledby="newsletter-title">
      <div className="panel panel-peach newsletter">
        <div className="newsletter-copy">
          <h2 id="newsletter-title">Get Daily Dose in your inbox</h2>
          <p>Supplement basics and routine tips, sent by email.</p>
        </div>
        {/* noValidate swaps the browser's popups for our own message; the input's rules still apply. */}
        <form noValidate onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email">Email address (required)</label>
          <div className="newsletter-fields">
            {/* The pattern also requires a domain ending, which type="email" alone doesn't.
                No name, so an early submit before the script loads can't put the email in the URL. */}
            <input
              ref={inputRef}
              id="newsletter-email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              required
              pattern=".+@.+\.[^.]{2,}"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "newsletter-error" : undefined}
              onChange={clearMessages}
            />
            <button className="button" type="submit">
              Subscribe
            </button>
          </div>
          {error && (
            <p className="newsletter-error" id="newsletter-error" role="alert">
              {error}
            </p>
          )}
          <p role="status">
            {submitted && "Thanks for your interest! Sign-ups aren’t open yet, so your email wasn’t saved."}
          </p>
        </form>
      </div>
    </section>
  );
}
