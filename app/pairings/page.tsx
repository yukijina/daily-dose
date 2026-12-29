import type { Metadata } from "next";
import { RoutineCheck } from "@/components/RoutineCheck";
import { pairings, type PairingKind } from "@/lib/pairings";
import { supplements } from "@/lib/supplements";

export const metadata: Metadata = {
  title: "Supplement pairings | Daily Dose",
  description:
    "See which common supplements work well together, which to take at different times, and which to ask about first.",
};

const groups: { kind: PairingKind; title: string; text: string }[] = [
  { kind: "together", title: "Better together", text: "These support each other." },
  { kind: "apart", title: "Better apart", text: "These compete, so leave a gap between them." },
  { kind: "ask", title: "Ask first", text: "Check with a doctor or pharmacist before combining these." },
];

const nameById = new Map(supplements.map((s) => [s.id, s.name]));

export default function PairingsPage() {
  return (
    <main id="main" className="page-section pairings" tabIndex={-1}>
      <h1>Pairings</h1>
      <p>Some supplements help each other. Others are better at different times of day.</p>

      <RoutineCheck />

      {groups.map(({ kind, title, text }) => (
        <section key={kind} className="pairing-group" aria-labelledby={`${kind}-title`}>
          <h2 id={`${kind}-title`}>{title}</h2>
          <p>{text}</p>
          <ul className="card-grid">
            {pairings
              .filter((pairing) => pairing.kind === kind)
              .map(({ ids, reason, tip, sources }) => (
                <li key={ids.join("+")} className="pairing-card" data-kind={kind}>
                  <h3>{ids.map((id) => nameById.get(id)).join(" + ")}</h3>
                  <p>{reason}</p>
                  <p>
                    <strong>What to do:</strong> {tip}
                  </p>
                  <ul className="pairing-sources" aria-label="Sources">
                    {sources.map(({ label, url }) => (
                      <li key={url}>
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          {label}
                          <span className="visually-hidden"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
