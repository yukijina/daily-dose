export const categories = ["Vitamins", "Minerals", "Herbs", "Everyday extras"] as const;

export type Category = (typeof categories)[number];

export type Supplement = {
  id: string;
  name: string;
  category: Category;
  /** What people generally take it for, in one sentence. */
  purpose: string;
  /** How it is commonly taken. */
  timing: string;
  /** The main thing to check before taking it. */
  caution: string;
};

// General educational information only. Deliberately contains no dosages.
export const supplements: Supplement[] = [
  {
    id: "vitamin-d",
    name: "Vitamin D",
    category: "Vitamins",
    purpose: "Helps the body absorb calcium and supports bones, muscles and normal immune function.",
    timing: "With a meal that contains some fat. Any time of day is fine.",
    caution: "It builds up in the body, so very high amounts over time can be harmful.",
  },
  {
    id: "vitamin-c",
    name: "Vitamin C",
    category: "Vitamins",
    purpose: "Used to make collagen, supports immune function and improves iron absorption from plant foods.",
    timing: "Any time of day, with or without food.",
    caution: "Large amounts can upset the stomach. Ask first if you have had kidney stones.",
  },
  {
    id: "vitamin-b12",
    name: "Vitamin B12",
    category: "Vitamins",
    purpose: "Supports nerve function and red blood cells. Often used by people who eat few animal foods.",
    timing: "Any time of day. Many people choose the morning.",
    caution: "Ongoing tiredness or numbness is worth a blood test, not just a supplement.",
  },
  {
    id: "folate",
    name: "Folate",
    category: "Vitamins",
    purpose: "Helps cells divide and make DNA. Especially important before and during early pregnancy.",
    timing: "Any time of day, at a regular hour.",
    caution: "High amounts can hide a B12 deficiency, and it can interact with methotrexate and some seizure medicines.",
  },
  {
    id: "vitamin-k",
    name: "Vitamin K",
    category: "Vitamins",
    purpose: "Needed for normal blood clotting and plays a part in bone health.",
    timing: "With a meal that contains some fat.",
    caution: "It can make warfarin less effective. Talk to your prescriber before starting or stopping it.",
  },
  {
    id: "magnesium",
    name: "Magnesium",
    category: "Minerals",
    purpose: "Supports muscle and nerve function and energy production.",
    timing: "Often taken in the evening, with food if it upsets your stomach.",
    caution: "Can loosen stools and block some antibiotics. Ask first if you have kidney disease.",
  },
  {
    id: "iron",
    name: "Iron",
    category: "Minerals",
    purpose: "Used to make hemoglobin, which carries oxygen in the blood.",
    timing: "Absorbed best on an empty stomach, away from calcium, coffee and tea.",
    caution: "Best taken only when a test shows you need it. Keep away from children, as an overdose can be fatal.",
  },
  {
    id: "zinc",
    name: "Zinc",
    category: "Minerals",
    purpose: "Supports immune function, wound healing and the sense of taste.",
    timing: "With food, since it can cause nausea on an empty stomach.",
    caution: "High amounts over time can lead to copper deficiency. It can also block some antibiotics.",
  },
  {
    id: "calcium",
    name: "Calcium",
    category: "Minerals",
    purpose: "Builds and maintains bones and teeth, and helps muscles contract.",
    timing: "Calcium carbonate goes with food. Calcium citrate works either way.",
    caution: "Keep it apart from iron, thyroid medicine and some antibiotics.",
  },
  {
    id: "ashwagandha",
    name: "Ashwagandha",
    category: "Herbs",
    purpose: "A traditional Ayurvedic herb that people use for stress and sleep. Evidence is still limited.",
    timing: "Often taken in the evening, with food.",
    caution: "Avoid in pregnancy. Ask first if you have thyroid or liver problems or take sedatives.",
  },
  {
    id: "turmeric",
    name: "Turmeric",
    category: "Herbs",
    purpose: "Contains curcumin, which people often use for joint comfort. Evidence is mixed.",
    timing: "With a meal. Some products add black pepper to increase absorption.",
    caution: "Can interact with blood thinners. Rare liver injuries have been reported.",
  },
  {
    id: "ginger",
    name: "Ginger",
    category: "Herbs",
    purpose: "Commonly used to ease mild nausea and settle the stomach.",
    timing: "With or after food.",
    caution: "Can cause heartburn. Ask first if you take blood thinners.",
  },
  {
    id: "omega-3",
    name: "Omega-3",
    category: "Everyday extras",
    purpose: "Provides EPA and DHA, the fats found in oily fish, which support heart and brain function.",
    timing: "With a meal, which also helps prevent a fishy aftertaste.",
    caution: "Ask first if you take blood thinners or have an irregular heartbeat. Check for fish allergens.",
  },
  {
    id: "probiotics",
    name: "Probiotics",
    category: "Everyday extras",
    purpose: "Live microbes used to support digestion. Effects depend on the specific strain.",
    timing: "Follow the label, because timing differs between products.",
    caution: "Not suitable for everyone with a weakened immune system. Ask your doctor first.",
  },
  {
    id: "melatonin",
    name: "Melatonin",
    category: "Everyday extras",
    purpose: "A hormone that signals night-time to the body. Used short term for jet lag and sleep timing.",
    timing: "In the evening, before bed.",
    caution: "Causes drowsiness, so don't drive afterwards. It is prescription-only in some countries.",
  },
  {
    id: "creatine",
    name: "Creatine",
    category: "Everyday extras",
    purpose: "Helps muscles produce quick energy. Used alongside strength and sprint training.",
    timing: "Any time of day. Taking it regularly matters more than the hour.",
    caution: "Can cause a little water weight. Ask first if you have kidney disease.",
  },
];
