export type Article = {
  slug: string;
  title: string;
  /** Shown on the articles page and used as the page description. */
  summary: string;
  image: { src: string; alt: string };
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  sources: { label: string; url: string }[];
};

// General educational information only. Like the supplement list, deliberately contains no dosages.
export const articles: Article[] = [
  {
    slug: "supplements-after-workout",
    title: "Supplements after a workout: what is worth taking?",
    summary:
      "Protein, creatine and tart cherry are all sold for recovery. Here is what each one can do, and why the clock matters less than you might think.",
    image: {
      src: "/articles/after-workout.svg",
      alt: "Illustration of a protein shaker with a dumbbell, a banana and two capsules.",
    },
    intro:
      "The time after a workout is when your body refuels and repairs muscle. Food, fluids and rest do most of that work. A few supplements can help fill a gap, but none of them has to be swallowed the moment you put the weights down.",
    sections: [
      {
        heading: "Protein: useful if meals fall short",
        paragraphs: [
          "Strength training and protein both prompt your body to build muscle, and they work better together. A shake is a handy way to get protein when a meal is hours away. If you are about to eat eggs, fish, tofu or yogurt, you may not need one.",
          "There is no need to rush. The muscle-building effect of a workout lasts at least a day, though it fades over time. Your total protein across the day matters more than the exact minute you have it.",
        ],
      },
      {
        heading: "Creatine: regular beats well timed",
        paragraphs: [
          "Creatine helps with short, repeated bursts of effort such as lifting and sprinting. It seems to do little for endurance activities such as distance running.",
          "After a workout is a fine time to take it, mainly because it is easy to remember. Some weight gain from extra water in the body is common. Ask a doctor first if you have kidney disease.",
        ],
      },
      {
        heading: "Tart cherry: promising, not proven",
        paragraphs: [
          "Tart cherry juice and capsules are popular for sore muscles, but results are mixed. In one study of runners, people taking it finished faster and had lower blood markers of inflammation, yet their thighs felt about as sore as everyone else’s.",
        ],
      },
      {
        heading: "Start with the basics",
        paragraphs: [
          "Drink water, eat a meal with protein and carbohydrates, and give yourself time to rest. If you do add a supplement, try one at a time so you can tell whether it helps. If you compete in a tested sport, look for products checked by an independent lab.",
          "Severe muscle pain, swelling or dark urine after exercise is not normal soreness. Get medical help straight away.",
        ],
      },
    ],
    sources: [
      {
        label: "NIH Office of Dietary Supplements: Dietary Supplements for Exercise and Athletic Performance",
        url: "https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-Consumer/",
      },
      {
        label: "International Society of Sports Nutrition: Protein and exercise",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5477153/",
      },
      {
        label: "International Society of Sports Nutrition: Nutrient timing",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5596471/",
      },
    ],
  },
  {
    slug: "evening-recovery-and-sleep",
    title: "Evening recovery: supplements, sleep and sore muscles",
    summary:
      "Recovery carries on overnight. See what is known about magnesium, bedtime protein and melatonin, and which evening habit to change first.",
    image: {
      src: "/articles/evening-recovery.svg",
      alt: "Illustration of a bed under a crescent moon, with a mug and a capsule on the bedside table.",
    },
    intro:
      "A hard workout does not end when you leave the gym. Your body keeps repairing muscle overnight, and too little sleep can get in the way. That makes your evening routine a good place to look, starting with the things that cost nothing.",
    sections: [
      {
        heading: "First, check your caffeine",
        paragraphs: [
          "Many pre-workout products contain caffeine, which can linger well into the night. In a small study, caffeine taken six hours before bed cut sleep by more than an hour, and people often did not notice.",
          "If you train after work, try a caffeine-free option before you add anything to help you sleep.",
        ],
      },
      {
        heading: "Magnesium: early evidence",
        paragraphs: [
          "Magnesium supports normal muscle and nerve function. A 2024 review found that it may ease soreness after exercise, but it covered only four studies and 73 people. The evidence that it improves sleep is also weak.",
          "It can loosen stools and block some antibiotics. Ask a doctor first if you have kidney disease.",
        ],
      },
      {
        heading: "Protein before bed: an option, not a rule",
        paragraphs: [
          "Casein, the slow-digesting protein in milk, can support muscle building overnight. Whether that leads to more strength is less clear, and some studies find no extra benefit.",
          "It makes most sense if you train in the evening or have not had much protein that day. If eating late upsets your stomach or your sleep, skip it.",
        ],
      },
      {
        heading: "Melatonin: for sleep timing, not muscles",
        paragraphs: [
          "Melatonin signals night-time to the body and may help some people fall asleep sooner. It is not a muscle recovery supplement. Short-term use appears safe for most people, but less is known about long-term use.",
          "It causes drowsiness, so don’t drive afterwards. Speak to a doctor first if you are pregnant or breastfeeding, have epilepsy or take blood thinners.",
        ],
      },
      {
        heading: "A simple evening plan",
        paragraphs: [
          "Eat a proper dinner, dim the lights and keep a regular bedtime. Give that a couple of weeks before deciding whether you need a supplement at all. If poor sleep carries on, talk to a doctor.",
        ],
      },
    ],
    sources: [
      {
        label: "Journal of Clinical Sleep Medicine: Caffeine taken 0, 3 or 6 hours before bed",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3805807/",
      },
      {
        label: "Journal of Translational Medicine: Magnesium and muscle soreness, a systematic review",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11227245/",
      },
      {
        label: "BMC Complementary Medicine and Therapies: Magnesium for insomnia in older adults",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8053283/",
      },
      {
        label: "Frontiers in Nutrition: Protein before sleep and the muscle response to exercise",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6415027/",
      },
      {
        label: "NCCIH: Melatonin, what you need to know",
        url: "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know",
      },
    ],
  },
];
