"use client";

import Link from "next/link";
import { checkRoutine, type RoutineMatch } from "@/lib/pairings";
import { useRoutine } from "@/lib/routine";
import { supplements } from "@/lib/supplements";

const nameById = new Map(supplements.map((s) => [s.id, s.name]));

function describe({ pairing, shared, needsAttention }: RoutineMatch) {
  const where = shared.map((slot) => (slot === "morning" ? "Morning" : "Evening")).join(" and ");

  if (pairing.kind === "ask") return { label: "Ask first", text: `${pairing.reason} ${pairing.tip}` };
  if (pairing.kind === "apart") {
    return needsAttention
      ? { label: "Space out", text: `Both are in ${where}. ${pairing.reason} ${pairing.tip}` }
      : { label: "Already apart", text: "You have these at different times of day, which keeps them apart." };
  }
  return needsAttention
    ? { label: "Try together", text: `You have these at different times of day. ${pairing.reason} ${pairing.tip}` }
    : { label: "Good match", text: `${pairing.reason} ${pairing.tip}` };
}

/** Checks the saved routine against the known pairings. */
export function RoutineCheck() {
  const routine = useRoutine();
  const count = new Set([...routine.morning, ...routine.evening]).size;
  const matches = checkRoutine(routine);
  const attention = matches.filter((match) => match.needsAttention).length;

  return (
    <section className="panel panel-mint routine-check" aria-labelledby="routine-check-title">
      <h2 id="routine-check-title">Your routine check</h2>

      {count < 2 ? (
        <p>
          {count === 0 ? "Your routine is empty." : "You have one supplement in your routine."} Add at
          least two and any pairs we know about will show up here.
        </p>
      ) : matches.length === 0 ? (
        <p>None of the pairs on this page are in your routine.</p>
      ) : (
        <>
          <p>
            {attention === 0
              ? "Nothing to change among the pairs on this page."
              : `${attention} ${attention === 1 ? "pair" : "pairs"} to look at.`}
          </p>
          <ul>
            {matches.map((match) => {
              const { label, text } = describe(match);
              return (
                <li key={match.pairing.ids.join("+")}>
                  <h3>{match.pairing.ids.map((id) => nameById.get(id)).join(" + ")}</h3>
                  <p className="pill-label" data-attention={match.needsAttention}>
                    {label}
                  </p>
                  <p>{text}</p>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {count >= 2 && (
        <p className="routine-check-note">
          This only covers the pairs listed below, and it can’t see any medicines you take. A pair
          that isn’t listed isn’t necessarily safe.
        </p>
      )}

      <Link className="button" href={count === 0 ? "/discover" : "/discover#routine"}>
        {count === 0 ? "Browse supplements" : "Edit my routine"}
      </Link>
    </section>
  );
}
