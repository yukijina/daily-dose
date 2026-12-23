"use client";

import { useRoutine } from "@/lib/routine";

export function RoutineLink() {
  const { morning, evening } = useRoutine();
  const count = morning.length + evening.length;

  return (
    <a href="#routine">
      My routine
      {count > 0 && (
        <span className="count">
          {count}
          <span className="visually-hidden"> {count === 1 ? "item" : "items"}</span>
        </span>
      )}
    </a>
  );
}
