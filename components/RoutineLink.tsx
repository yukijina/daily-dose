"use client";

import Link from "next/link";
import { useRoutine } from "@/lib/routine";

export function RoutineLink() {
  const { morning, evening } = useRoutine();
  const count = morning.length + evening.length;

  // The home page hides an empty routine, so link to the one on Discover instead.
  return (
    <Link href={count > 0 ? "/#routine" : "/discover#routine"}>
      My routine
      {count > 0 && (
        <span className="count">
          {count}
          <span className="visually-hidden"> {count === 1 ? "item" : "items"}</span>
        </span>
      )}
    </Link>
  );
}
