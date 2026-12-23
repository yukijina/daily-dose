import type { Slot } from "@/lib/routine";

export function SlotIcon({ slot }: { slot: Slot }) {
  return (
    <svg className="slot-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {slot === "morning" ? (
        <>
          <circle cx="12" cy="12" r="5" fill="currentColor" />
          <path
            d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      ) : (
        <path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11z" fill="currentColor" />
      )}
    </svg>
  );
}
