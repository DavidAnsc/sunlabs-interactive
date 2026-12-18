// Interview notes, copied from Part 4 of the "Marketing assignment" Google Doc.
export type InterviewQuestion = { tag: string; short: string; text: string };

export const interviewQuestions: InterviewQuestion[] = [
  { tag: "P4", short: "trust", text: "What makes you trust a company?" },
  { tag: "P2", short: "price vs life", text: "Best build quality and 6–7 years of life at $500+, or 2–3 years at $300?" },
  { tag: "P1", short: "umbrella size", text: "What size of beach umbrella would you take to the beach? Lighter and smaller with less battery, or heavier and bigger with more?" },
  { tag: "P4", short: "website", text: "How much do you care about a company's official website? Does it build trust?" },
  { tag: "P3", short: "where to buy", text: "Where do you usually buy medium–large outdoor devices?" },
  { tag: "P1", short: "would buy?", text: "Would you buy this product based on the website?" },
];

// Names are kept out of the repo: set VITE_INTERVIEWEE_1 … _6 in sunlabs-pitch/.env (see .env.example).
function envName(i: number): string {
  const v: string | undefined = import.meta.env[`VITE_INTERVIEWEE_${i}`];
  return v !== undefined && v !== "" ? v : `Interviewee ${i}`;
}

export const interviewNames: string[] = [1, 2, 3, 4, 5, 6].map(envName);

export type Interviewee = {
  name: string;
  where: string;
  answers: string[];
  cheaper: boolean;
  smaller: boolean;
  canadianTire: boolean;
  wouldBuy: "yes" | "maybe" | "no";
};

export const interviewees: Interviewee[] = [
  {
    name: interviewNames[0],
    where: "—",
    answers: ["Reliability, predictability, communication; they say what they're going to do.", "Cheaper, if it's not for home security.", "A bigger one, better for power life and more multi-use.", "Yes, he likes to research before he buys to compare.", "Princess Auto, Canadian Tire, Home Depot.", "Yes, definitely."],
    cheaper: true,
    smaller: false,
    canadianTire: true,
    wouldBuy: "yes",
  },
  {
    name: interviewNames[1],
    where: "—",
    answers: ["Reliability, predictability, communication, efficiency.", "Cheaper.", "A smaller one, because it's lighter and easier to move around.", "Yes, she likes to research before buying.", "Princess Auto, Canadian Tire, Home Depot.", "Yes, definitely."],
    cheaper: true,
    smaller: true,
    canadianTire: true,
    wouldBuy: "yes",
  },
  {
    name: interviewNames[2],
    where: "David's home",
    answers: ["Quality in actual use, public reviews, and recommendations from people she knows.", "Probably the $300 option: technology changes quickly, and better, cheaper products may exist in 2–3 years.", "Large enough for two or three people, but smaller and lighter because she has limited physical strength.", "How professional and well-designed the website is.", "Canadian Tire, or outdoor brands' official online stores.", "She might buy it, but she's not entirely sure."],
    cheaper: true,
    smaller: true,
    canadianTire: true,
    wouldBuy: "maybe",
  },
  {
    name: interviewNames[3],
    where: "David's home",
    answers: ["Recommendations from people he knows.", "Build quality.", "A smaller, lighter product with a lower battery capacity.", "Yes, but the company would first need a way to get him to visit its website.", "Canadian Tire.", "No, because he doesn't currently need the product."],
    cheaper: false,
    smaller: true,
    canadianTire: true,
    wouldBuy: "no",
  },
  {
    name: interviewNames[4],
    where: "David's home",
    answers: ["Good reviews, a proper price, and a company that responds to customers.", "Cheaper. $500 is too much for him.", "Small enough to fit in a backpack but with enough power for two; lighter and smaller.", "It looks cool, so it affects him at some level, but not too much.", "Amazon or Canadian Tire. Maybe ask parents to choose.", "Maybe, but he has to check with his parents first."],
    cheaper: true,
    smaller: true,
    canadianTire: true,
    wouldBuy: "maybe",
  },
  {
    name: interviewNames[5],
    where: "—",
    answers: ["If people are talking about how well it works and it has good reviews.", "Cheaper. $500 is too expensive for him.", "Small, because he has limited storage space at home.", "It's good to see the product and all the information before buying, and to check later for updates and uses.", "Canadian Tire.", "No, he doesn't need or want this product."],
    cheaper: true,
    smaller: true,
    canadianTire: true,
    wouldBuy: "no",
  },
];
