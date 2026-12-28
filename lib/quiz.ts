export type QuizQuestion = {
  question: string;
  choices: string[];
  /** Position of the correct choice in `choices`, starting at 0. */
  answer: number;
  /** Shown with the results, whether or not the answer was right. */
  explanation: string;
};

// General educational information only. Like the supplement list, deliberately contains no dosages.
export const quizQuestions: QuizQuestion[] = [
  {
    question: "Which vitamin does your skin make in sunlight?",
    choices: ["Vitamin C", "Vitamin D", "Vitamin K", "Vitamin B12"],
    answer: 1,
    explanation:
      "Sunlight on bare skin prompts your body to make vitamin D. You can also get it from oily fish, fortified foods and supplements.",
  },
  {
    question: "Which mineral is best known for building bones and teeth?",
    choices: ["Calcium", "Iron", "Zinc", "Iodine"],
    answer: 0,
    explanation:
      "Almost all the calcium in your body is stored in your bones and teeth. Vitamin D helps you absorb it from food.",
  },
  {
    question: "What does iron help your body do?",
    choices: ["See in dim light", "Digest fat", "Carry oxygen in the blood", "Fall asleep"],
    answer: 2,
    explanation:
      "Your body uses iron to make hemoglobin, the part of red blood cells that carries oxygen. It is best to take iron only when a test shows you need it.",
  },
  {
    question: "What helps you absorb more iron from plant foods such as beans and spinach?",
    choices: ["Tea", "Coffee", "Calcium", "Vitamin C"],
    answer: 3,
    explanation:
      "Vitamin C makes the iron in plant foods easier to absorb, so a squeeze of lemon or some peppers can help. Tea, coffee and calcium can all reduce how much you take in.",
  },
  {
    question: "Who is most likely to need a vitamin B12 supplement?",
    choices: [
      "Someone who eats a lot of fish",
      "Someone who eats a vegan diet",
      "Someone who drinks milk every day",
    ],
    answer: 1,
    explanation:
      "B12 is found naturally in animal foods such as meat, fish, eggs and dairy. People who avoid all of these usually need fortified foods or a supplement.",
  },
  {
    question: "Which vitamin is especially important before and during early pregnancy?",
    choices: ["Folate", "Vitamin K", "Vitamin E", "Vitamin C"],
    answer: 0,
    explanation:
      "Folate, also sold as folic acid, helps prevent certain birth defects of the brain and spine. These can develop before someone knows they are pregnant.",
  },
  {
    question: "What does magnesium support?",
    choices: [
      "Hair color",
      "Eyesight in the dark",
      "Normal muscle and nerve function",
      "Protection from sunburn",
    ],
    answer: 2,
    explanation:
      "Magnesium helps muscles and nerves work normally and plays a part in making energy. Nuts, seeds, beans and leafy greens are good food sources.",
  },
  {
    question: "Which food is a natural source of the omega-3 fats EPA and DHA?",
    choices: ["White rice", "Apples", "Potatoes", "Salmon"],
    answer: 3,
    explanation:
      "Oily fish such as salmon, sardines and mackerel provide EPA and DHA. Algae oil is a plant-based option.",
  },
  {
    question: "What is melatonin commonly used for?",
    choices: ["Jet lag and sleep timing", "Building muscle", "Strengthening bones"],
    answer: 0,
    explanation:
      "Melatonin is a hormone that signals night-time to your body. People often use it short term for jet lag. It causes drowsiness, so don’t drive after taking it.",
  },
  {
    question: "Which statement about supplements is true?",
    choices: [
      "Natural supplements are always safe",
      "Taking more always works better",
      "Some can affect how medicines work",
      "They can replace a balanced diet",
    ],
    answer: 2,
    explanation:
      "Some supplements interact with medicines. For example, vitamin K can make warfarin less effective. Check with a doctor or pharmacist before you start one.",
  },
];
