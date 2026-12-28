"use client";

import { useEffect, useRef } from "react";
import { useRoutine } from "@/lib/routine";
import { Routine } from "./Routine";

/** The home page's routine section, shown only once something has been added. */
export function HomeRoutine() {
  const { morning, evening } = useRoutine();
  const isEmpty = morning.length + evening.length === 0;
  const jumped = useRef(false);

  useEffect(() => {
    // The section is missing from the server HTML, so the browser can't jump to it on first load.
    if (isEmpty || jumped.current) return;
    jumped.current = true;
    if (window.location.hash === "#routine") {
      document.getElementById("routine")?.scrollIntoView();
    }
  }, [isEmpty]);

  if (isEmpty) return null;

  return (
    <div className="page-section">
      <div className="panel panel-mint">
        <Routine />
      </div>
    </div>
  );
}
