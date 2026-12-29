export type Food = {
  id: string;
  name: string;
  image: { src: string; alt: string };
  description: string;
  nutrients: string[];
  benefits: string[];
  sources: { label: string; url: string }[];
};

const lpi = (path: string) => `https://lpi.oregonstate.edu/mic/${path}`;
const harvard = (path: string) => `https://nutritionsource.hsph.harvard.edu/${path}/`;

// General educational information only. Only list a nutrient if a linked source names the food for it.
export const foods: Food[] = [
  {
    id: "salmon",
    name: "Salmon",
    image: { src: "/foods/salmon.svg", alt: "Illustration of a salmon fillet on a board with lemon and dill." },
    description: "An oily fish that is quick to bake, grill or pan-fry.",
    nutrients: ["Omega-3", "Vitamin D", "Vitamin B12"],
    benefits: [
      "Eating seafood is linked to a modestly lower risk of heart disease.",
      "Vitamin D helps keep bones, teeth and muscles healthy.",
    ],
    sources: [
      { label: "Linus Pauling Institute: Essential fatty acids", url: lpi("other-nutrients/essential-fatty-acids") },
      { label: "Linus Pauling Institute: Vitamin B12", url: lpi("vitamins/vitamin-B12") },
      { label: "NHS: Vitamin D", url: "https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-d/" },
    ],
  },
  {
    id: "eggs",
    name: "Eggs",
    image: { src: "/foods/eggs.svg", alt: "Illustration of a whole egg beside a halved boiled egg." },
    description: "An easy source of protein at any meal. The vitamin D is in the yolk.",
    nutrients: ["Protein", "Choline", "Vitamin D"],
    benefits: [
      "Choline is used to make cell membranes and a chemical that carries nerve signals.",
      "Vitamin D helps your body manage calcium.",
    ],
    sources: [
      { label: "Harvard Nutrition Source: Eggs", url: harvard("food-features/eggs") },
      { label: "Linus Pauling Institute: Choline", url: lpi("other-nutrients/choline") },
      { label: "NHS: Vitamin D", url: "https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-d/" },
    ],
  },
  {
    id: "lentils",
    name: "Lentils",
    image: { src: "/foods/lentils.svg", alt: "Illustration of a bowl piled with cooked lentils." },
    description: "Small pulses that cook without soaking. Good in soups, curries and salads.",
    nutrients: ["Fiber", "Folate", "Iron"],
    benefits: [
      "Fiber-rich diets are linked to a lower risk of heart disease and type 2 diabetes.",
      "Iron helps your blood carry oxygen.",
    ],
    sources: [
      { label: "Harvard Nutrition Source: Lentils", url: harvard("food-features/lentils") },
      { label: "Linus Pauling Institute: Fiber", url: lpi("other-nutrients/fiber") },
      { label: "Linus Pauling Institute: Iron", url: lpi("minerals/iron") },
    ],
  },
  {
    id: "spinach",
    name: "Spinach",
    image: { src: "/foods/spinach.svg", alt: "Illustration of a tied bunch of spinach leaves." },
    description: "A mild leafy green to eat raw in salads or wilt into hot dishes.",
    nutrients: ["Vitamin K", "Folate", "Magnesium"],
    benefits: [
      "Vitamin K is needed for normal blood clotting.",
      "Folate helps your body make DNA.",
    ],
    sources: [
      { label: "Linus Pauling Institute: Vitamin K", url: lpi("vitamins/vitamin-K") },
      { label: "Linus Pauling Institute: Folate", url: lpi("vitamins/folate") },
      { label: "Linus Pauling Institute: Magnesium", url: lpi("minerals/magnesium") },
    ],
  },
  {
    id: "almonds",
    name: "Almonds",
    image: { src: "/foods/almonds.svg", alt: "Illustration of a bowl of almonds." },
    description: "A crunchy snack that keeps well. Also good over yogurt or salads.",
    nutrients: ["Vitamin E", "Magnesium", "Fiber"],
    benefits: [
      "Vitamin E is an antioxidant that helps protect cell membranes.",
      "Magnesium supports nerves, muscles and a steady heart rhythm.",
    ],
    sources: [
      { label: "Harvard Nutrition Source: Almonds", url: harvard("food-features/almonds") },
      { label: "Linus Pauling Institute: Vitamin E", url: lpi("vitamins/vitamin-E") },
      { label: "Linus Pauling Institute: Magnesium", url: lpi("minerals/magnesium") },
    ],
  },
  {
    id: "oranges",
    name: "Oranges",
    image: { src: "/foods/oranges.svg", alt: "Illustration of a whole orange, a halved orange and a wedge." },
    description: "A sweet, juicy fruit that needs no preparation beyond peeling.",
    nutrients: ["Vitamin C", "Potassium"],
    benefits: [
      "Vitamin C is used to make collagen and helps you absorb iron from plant foods.",
      "Potassium helps nerves and muscles work, including the heart.",
    ],
    sources: [
      { label: "Linus Pauling Institute: Vitamin C", url: lpi("vitamins/vitamin-C") },
      { label: "Linus Pauling Institute: Potassium", url: lpi("minerals/potassium") },
    ],
  },
  {
    id: "sweet-potatoes",
    name: "Sweet potatoes",
    image: {
      src: "/foods/sweet-potatoes.svg",
      alt: "Illustration of a sweet potato with three orange slices cut from it.",
    },
    description: "A naturally sweet root to roast, mash or bake whole. Orange ones have the most beta-carotene.",
    nutrients: ["Beta-carotene", "Potassium", "Fiber"],
    benefits: [
      "Your body turns beta-carotene into vitamin A, which supports vision and immune function.",
      "Potassium helps nerves and muscles work.",
    ],
    sources: [
      { label: "Harvard Nutrition Source: Sweet potatoes", url: harvard("food-features/sweet-potatoes") },
      { label: "Linus Pauling Institute: Vitamin A", url: lpi("vitamins/vitamin-A") },
      { label: "Linus Pauling Institute: Potassium", url: lpi("minerals/potassium") },
    ],
  },
  {
    id: "yogurt",
    name: "Yogurt",
    image: { src: "/foods/yogurt.svg", alt: "Illustration of a bowl of yogurt topped with berries." },
    description: "Milk fermented with live bacteria. Top plain yogurt with fruit or nuts.",
    nutrients: ["Protein", "Calcium", "Vitamin B12"],
    benefits: [
      "Calcium builds bones and teeth and helps muscles contract.",
      "Vitamin B12 helps protect the coating around your nerves.",
    ],
    sources: [
      { label: "Harvard Nutrition Source: Yogurt", url: harvard("food-features/yogurt") },
      { label: "Linus Pauling Institute: Calcium", url: lpi("minerals/calcium") },
      { label: "Linus Pauling Institute: Vitamin B12", url: lpi("vitamins/vitamin-B12") },
    ],
  },
];
