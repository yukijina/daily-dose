"use client";

import { toggleInRoutine, useRoutine, type Slot } from "@/lib/routine";
import type { Supplement } from "@/lib/supplements";
import { SlotIcon } from "./SlotIcon";

const slots: { slot: Slot; label: string }[] = [
  { slot: "morning", label: "Morning" },
  { slot: "evening", label: "Evening" },
];

export function SupplementCard({ supplement }: { supplement: Supplement }) {
  const routine = useRoutine();
  const { id, name, category, purpose, timing, caution } = supplement;

  return (
    <article className="card" data-category={category} aria-labelledby={`${id}-name`}>
      <h2 id={`${id}-name`}>{name}</h2>
      <p className="card-category">{category}</p>
      <p className="card-purpose">{purpose}</p>

      <details>
        <summary>
          Timing and cautions<span className="visually-hidden"> for {name}</span>
        </summary>
        <dl>
          <dt>When to take it</dt>
          <dd>{timing}</dd>
          <dt>Check first</dt>
          <dd>{caution}</dd>
        </dl>
      </details>

      <div className="card-actions" role="group" aria-label={`Add ${name} to your routine`}>
        {slots.map(({ slot, label }) => (
          <button
            key={slot}
            type="button"
            className="slot-button"
            data-slot={slot}
            aria-pressed={routine[slot].includes(id)}
            onClick={() => toggleInRoutine(slot, id)}
          >
            <SlotIcon slot={slot} />
            {label}
          </button>
        ))}
      </div>
    </article>
  );
}
