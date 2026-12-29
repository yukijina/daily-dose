import type { Routine, Slot } from "./routine";

export type PairingKind = "together" | "apart" | "ask";

export type Pairing = {
  /** Two ids from the supplement list. */
  ids: [string, string];
  kind: PairingKind;
  /** Why the pair matters. */
  reason: string;
  /** What to do about it. */
  tip: string;
  /** For "together" pairs that only help each other when taken at the same time. */
  sameTime?: boolean;
  sources: { label: string; url: string }[];
};

// General educational information only. Like the supplement list, deliberately contains no dosages.
// Only add a pair that a reputable source describes, and link that source.
export const pairings: Pairing[] = [
  {
    ids: ["iron", "vitamin-c"],
    kind: "together",
    reason: "Vitamin C helps your body absorb the type of iron found in plant foods and most supplements.",
    tip: "Take them at the same time to get the benefit.",
    sameTime: true,
    sources: [
      { label: "Linus Pauling Institute: Iron", url: "https://lpi.oregonstate.edu/mic/minerals/iron" },
    ],
  },
  {
    ids: ["calcium", "vitamin-d"],
    kind: "together",
    reason: "Your body needs enough vitamin D to absorb calcium well.",
    tip: "They don’t have to be taken at the same moment. Getting enough of both is what counts.",
    sources: [
      { label: "Linus Pauling Institute: Calcium", url: "https://lpi.oregonstate.edu/mic/minerals/calcium" },
    ],
  },
  {
    ids: ["folate", "vitamin-b12"],
    kind: "together",
    reason: "They work as a team in the body, including in keeping homocysteine levels in check.",
    tip: "High amounts of folic acid can delay the diagnosis of a B12 deficiency, so get symptoms such as numbness checked.",
    sources: [
      { label: "Linus Pauling Institute: Folate", url: "https://lpi.oregonstate.edu/mic/vitamins/folate" },
    ],
  },
  {
    ids: ["iron", "calcium"],
    kind: "apart",
    reason: "Calcium reduces how much iron you absorb when the two are taken together.",
    tip: "Take iron two hours apart from calcium supplements and calcium-rich foods.",
    sources: [
      { label: "Linus Pauling Institute: Iron", url: "https://lpi.oregonstate.edu/mic/minerals/iron" },
    ],
  },
  {
    ids: ["iron", "zinc"],
    kind: "apart",
    reason: "On an empty stomach, high amounts of iron can reduce how much zinc you absorb.",
    tip: "Take them at different times. If you do take both at once, having them with food seems to avoid the problem.",
    sources: [
      { label: "Linus Pauling Institute: Iron", url: "https://lpi.oregonstate.edu/mic/minerals/iron" },
      { label: "Linus Pauling Institute: Zinc", url: "https://lpi.oregonstate.edu/mic/minerals/zinc" },
    ],
  },
  {
    ids: ["melatonin", "ashwagandha"],
    kind: "ask",
    reason: "Both can make you sleepy. Together they might cause too much sleepiness or slowed breathing.",
    tip: "Ask a doctor or pharmacist before combining them, especially if you take sedatives.",
    sources: [
      { label: "MedlinePlus: Melatonin", url: "https://medlineplus.gov/druginfo/natural/940.html" },
      { label: "MedlinePlus: Ashwagandha", url: "https://medlineplus.gov/druginfo/natural/953.html" },
    ],
  },
  {
    ids: ["omega-3", "turmeric"],
    kind: "ask",
    reason: "Both may slow blood clotting, so combining them might raise the risk of bleeding. Evidence is mixed.",
    tip: "Ask first if you take blood thinners, have a bleeding condition or have surgery coming up.",
    sources: [
      { label: "Mayo Clinic: Fish oil", url: "https://www.mayoclinic.org/drugs-supplements-fish-oil/art-20364810" },
      {
        label: "Welsh Medicines Advice Service: Turmeric",
        url: "https://www.wmic.wales.nhs.uk/turmeric-potential-interactions/",
      },
    ],
  },
  {
    ids: ["melatonin", "ginger"],
    kind: "ask",
    reason: "Both may slow blood clotting, so combining them might raise the risk of bleeding.",
    tip: "Ask first if you take blood thinners, have a bleeding condition or have surgery coming up.",
    sources: [
      { label: "MedlinePlus: Melatonin", url: "https://medlineplus.gov/druginfo/natural/940.html" },
    ],
  },
];

export type RoutineMatch = {
  pairing: Pairing;
  /** Slots that contain both supplements. */
  shared: Slot[];
  /** True when the visitor should change or check something. */
  needsAttention: boolean;
};

const slots: Slot[] = ["morning", "evening"];

/** Every known pairing where both supplements are in the routine, the ones to act on first. */
export function checkRoutine(routine: Pick<Routine, Slot>): RoutineMatch[] {
  const inRoutine = (id: string) => slots.some((slot) => routine[slot].includes(id));

  return pairings
    .filter(({ ids }) => ids.every(inRoutine))
    .map((pairing) => {
      const shared = slots.filter((slot) => pairing.ids.every((id) => routine[slot].includes(id)));
      const needsAttention =
        pairing.kind === "ask" ||
        (pairing.kind === "apart" && shared.length > 0) ||
        (pairing.sameTime === true && shared.length === 0);
      return { pairing, shared, needsAttention };
    })
    .sort((a, b) => Number(b.needsAttention) - Number(a.needsAttention));
}
