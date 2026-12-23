"use client";

import Link from "next/link";
import { useRef } from "react";
import { takenKey, toggleInRoutine, toggleTaken, useRoutine, type Slot } from "@/lib/routine";
import { supplements } from "@/lib/supplements";
import { SlotIcon } from "./SlotIcon";

const nameById = new Map(supplements.map((s) => [s.id, s.name]));

/** `sidebar` is the Discover page version, which also lists what has not been added yet. */
export function Routine({ sidebar = false }: { sidebar?: boolean }) {
  return (
    <section className="routine" id="routine" aria-labelledby="routine-title">
      <h2 id="routine-title">My routine</h2>
      <p>Tick things off as you take them. The ticks clear each day.</p>
      <Tray slot="morning" title="Morning" sidebar={sidebar} />
      <Tray slot="evening" title="Evening" sidebar={sidebar} />
      {sidebar && <NotAdded />}
    </section>
  );
}

function NotAdded() {
  const { morning, evening } = useRoutine();
  const remaining = supplements.filter((s) => !morning.includes(s.id) && !evening.includes(s.id));

  return (
    <div className="not-added">
      <h3>Not added yet ({remaining.length})</h3>
      {remaining.length > 0 ? (
        <ul>
          {remaining.map((s) => (
            <li key={s.id}>{s.name}</li>
          ))}
        </ul>
      ) : (
        <p>Every supplement is in your routine.</p>
      )}
    </div>
  );
}

function Tray({ slot, title, sidebar }: { slot: Slot; title: string; sidebar: boolean }) {
  const routine = useRoutine();
  const heading = useRef<HTMLHeadingElement>(null);
  const ids = routine[slot];
  const takenCount = ids.filter((id) => routine.taken.includes(takenKey(slot, id))).length;

  function remove(id: string) {
    toggleInRoutine(slot, id);
    // The clicked button disappears, so keep keyboard focus nearby.
    // On the home page the whole section goes once it is empty, so fall back to the main area.
    const isLast = routine.morning.length + routine.evening.length === 1;
    const target = isLast && !sidebar ? document.getElementById("main") : heading.current;
    target?.focus({ preventScroll: true });
  }

  return (
    <div className="tray" data-slot={slot}>
      <div className="tray-header">
        <SlotIcon slot={slot} />
        <h3 ref={heading} tabIndex={-1}>
          {title}
        </h3>
        {ids.length > 0 && (
          <p>
            {takenCount} of {ids.length} taken
          </p>
        )}
      </div>

      {ids.length > 0 ? (
        <ul>
          {ids.map((id) => {
            const name = nameById.get(id);
            return (
              <li key={id}>
                <label>
                  <input
                    type="checkbox"
                    checked={routine.taken.includes(takenKey(slot, id))}
                    onChange={() => toggleTaken(slot, id)}
                  />
                  <span>{name}</span>
                </label>
                <button
                  type="button"
                  className="remove"
                  aria-label={`Remove ${name} from ${slot}`}
                  onClick={() => remove(id)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="tray-empty">
          Empty. Choose {title} on any supplement{" "}
          {!sidebar && (
            <>
              in <Link href="/discover">Discover</Link>{" "}
            </>
          )}
          to add it here.
        </p>
      )}
    </div>
  );
}
