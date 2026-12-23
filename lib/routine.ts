"use client";

import { useSyncExternalStore } from "react";
import { supplements } from "./supplements";

export type Slot = "morning" | "evening";

export type Routine = Record<Slot, string[]> & {
  /** Items ticked off today, stored as "slot:id". Resets when the date changes. */
  taken: string[];
};

const STORAGE_KEY = "daily-dose:routine";
const EMPTY: Routine = { morning: [], evening: [], taken: [] };
const knownIds = new Set(supplements.map((s) => s.id));
const listeners = new Set<() => void>();

let cacheKey: string | undefined;
let cached: Routine = EMPTY;
// Used when the browser blocks localStorage; the routine then lasts until reload.
let fallback: string | null = null;

const today = () => new Date().toLocaleDateString("en-CA");

function readRaw() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? fallback;
  } catch {
    return fallback;
  }
}

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? [...new Set(value.filter((v) => typeof v === "string"))] : [];

function parse(raw: string | null, date: string): Routine {
  if (!raw) return EMPTY;
  try {
    const data = JSON.parse(raw);
    return {
      morning: strings(data?.morning).filter((id) => knownIds.has(id)),
      evening: strings(data?.evening).filter((id) => knownIds.has(id)),
      taken: data?.date === date ? strings(data?.taken) : [],
    };
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): Routine {
  const raw = readRaw();
  const date = today();
  const key = `${date}|${raw}`;
  if (key !== cacheKey) {
    cacheKey = key;
    cached = parse(raw, date);
  }
  return cached;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Sync with other tabs, and pick up a new day when the tab is reopened.
  window.addEventListener("storage", listener);
  document.addEventListener("visibilitychange", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
    document.removeEventListener("visibilitychange", listener);
  };
}

function save(routine: Routine) {
  const raw = JSON.stringify({ ...routine, date: today() });
  try {
    localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    fallback = raw;
  }
  notify();
}

const toggle = (list: string[], item: string) =>
  list.includes(item) ? list.filter((i) => i !== item) : [...list, item];

export const takenKey = (slot: Slot, id: string) => `${slot}:${id}`;

/** Add a supplement to a slot, or remove it if it is already there. */
export function toggleInRoutine(slot: Slot, id: string) {
  const routine = getSnapshot();
  save({
    ...routine,
    [slot]: toggle(routine[slot], id),
    taken: routine.taken.filter((key) => key !== takenKey(slot, id)),
  });
}

export function toggleTaken(slot: Slot, id: string) {
  const routine = getSnapshot();
  save({ ...routine, taken: toggle(routine.taken, takenKey(slot, id)) });
}

export const useRoutine = () => useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
