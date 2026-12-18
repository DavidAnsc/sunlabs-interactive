// Raw responses from "SUNLABS Solar Gear Survey (Responses)", Google Forms, Dec 17 2026.
export type SurveyResponse = {
  time: string;
  age: string;
  days: string;
  first: string;
  carry: number;
  maxPrice: string;
  buyWhere: string;
  hearAbout: string;
  trust: string;
};

export const responses: SurveyResponse[] = [
  { time: "2026-12-17 12:16", age: "55+", days: "6–15", first: "Corea", carry: 1, maxPrice: "$250–349", buyWhere: "Outdoor store", hearAbout: "Friends or family", trust: "If there was something great about the way they treat their employees, or how they impact their community." },
  { time: "2026-12-17 12:22", age: "40–54", days: "6–15", first: "None", carry: 1, maxPrice: "Under $250", buyWhere: "Amazon", hearAbout: "Store displays", trust: "If a lot of hikers I know and trust think it's good, and maybe if I got a chance to use it before purchase. But I don't really use electronics while hiking" },
  { time: "2026-12-17 18:25", age: "Under 18", days: "1–5", first: "Lumon", carry: 3, maxPrice: "$250–349", buyWhere: "Canadian Tire / Home Depot", hearAbout: "Instagram or TikTok", trust: "Yes I would trust SUNLABS but I would want to look around their website and reviews to make sure other people are liking it and it isn’t breaking a couple day after buying" },
  { time: "2026-12-17 18:56", age: "Under 18", days: "1–5", first: "None", carry: 3, maxPrice: "Under $250", buyWhere: "Amazon", hearAbout: "YouTube reviews", trust: "The price and the specs, combined with good customer reviews and non-sponsored video reviews on plstforms such as youtube." },
  { time: "2026-12-17 19:03", age: "Under 18", days: "1–5", first: "Flora", carry: 3, maxPrice: "Under $250", buyWhere: "Canadian Tire / Home Depot", hearAbout: "Instagram or TikTok", trust: "Watching reviews" },
  { time: "2026-12-17 19:35", age: "40–54", days: "6–15", first: "None", carry: 3, maxPrice: "Under $250", buyWhere: "Amazon", hearAbout: "YouTube reviews", trust: "User reviews and reputation" },
  { time: "2026-12-17 19:52", age: "Under 18", days: "15+", first: "Flora", carry: 4, maxPrice: "Under $250", buyWhere: "Canadian Tire / Home Depot", hearAbout: "YouTube reviews", trust: "Reviews from other people that use sunlabs" },
  { time: "2026-12-17 19:52", age: "Under 18", days: "6–15", first: "Lumon", carry: 3, maxPrice: "$250–349", buyWhere: "SUNLABS website", hearAbout: "YouTube reviews", trust: "professional certificates?" },
  { time: "2026-12-17 19:55", age: "55+", days: "15+", first: "Corea", carry: 5, maxPrice: "$450+", buyWhere: "Amazon", hearAbout: "Instagram or TikTok", trust: "I don't know." },
  { time: "2026-12-17 20:00", age: "Under 18", days: "0", first: "Flora", carry: 2, maxPrice: "$250–349", buyWhere: "SUNLABS website", hearAbout: "Store displays", trust: "" },
];

export type QuestionKey = "age" | "days" | "first" | "carry" | "maxPrice" | "buyWhere" | "hearAbout";

export type Question = {
  key: QuestionKey;
  tag: string;
  label: string;
  options: string[];
  headline: string;
  takeaway: string;
};

export const questions: Question[] = [
  {
    key: "first",
    tag: "P1",
    label: "Which SUNLABS product would you buy first?",
    options: ["Lumon", "Flora", "Corea", "None"],
    headline: "7 of 10 chose a SUNLABS product; Flora led with 3",
    takeaway: "Some interest in the lineup, but no clear Lumon-first preference. We lead with Lumon and Flora because both designs are complete; Corea stays in development until we test demand.",
  },
  {
    key: "carry",
    tag: "P1",
    label: "How easy is Lumon (35 × 35 × 50 cm) to carry from car to campsite? (1–5)",
    options: ["1", "2", "3", "4", "5"],
    headline: "Only 2 of 10 rated Lumon's portability 4 or 5 out of 5",
    takeaway: "Size is a concern, and 5 of 6 interviewees also preferred a smaller, lighter product. Before the first production run we test a smaller Lumon with adult campers and publish its weight and battery capacity.",
  },
  {
    key: "maxPrice",
    tag: "P2",
    label: "What is the most you would pay for Lumon (CAD)?",
    options: ["Under $250", "$250–349", "$350–449", "$450+"],
    headline: "A 50/50 split: 5 of 10 cap out under $250, 5 of 10 would pay $250+",
    takeaway: "$300 sits at the top of what many buyers expect. Fix: the first 100 Kickstarter backers pay $249, just under the $250 point half the survey chose, and we check production and shipping costs before launch.",
  },
  {
    key: "buyWhere",
    tag: "P3",
    label: "Where would you most likely buy a product like Lumon?",
    options: ["Amazon", "Canadian Tire / Home Depot", "SUNLABS website", "Outdoor store", "Kickstarter"],
    headline: "8 of 10 would buy through a retailer, not direct",
    takeaway: "Amazon (4), Canadian Tire / Home Depot (3) and an outdoor store (1). Kickstarter got no first choices, so we validate crowdfunding separately and add selective distribution through Amazon and retailers.",
  },
  {
    key: "hearAbout",
    tag: "P4",
    label: "Where do you usually hear about new outdoor gear?",
    options: ["YouTube reviews", "Instagram or TikTok", "Store displays", "Friends or family"],
    headline: "7 of 10 discover gear through YouTube or short-form video",
    takeaway: "YouTube reviews (4) and Instagram/TikTok (3) lead, so we expand from Instagram/TikTok to YouTube and send test units to honest reviewers.",
  },
  {
    key: "age",
    tag: "Profile",
    label: "What is your age?",
    options: ["Under 18", "18–24", "25–39", "40–54", "55+"],
    headline: "6 of 10 respondents are under 18, outside the 21–50 target",
    takeaway: "A sample flaw: the next round goes to a camping club and parents to reach the real target market.",
  },
  {
    key: "days",
    tag: "Profile",
    label: "Days a year camping, hiking or at the beach?",
    options: ["0", "1–5", "6–15", "15+"],
    headline: "6 of 10 spend 6+ days a year outdoors",
    takeaway: "The respondents are active outdoor users, which is the behavioural segment SUNLABS targets.",
  },
];

export const ageFilters: string[] = ["All", "Under 18", "18+"];

export function filterByAge(list: SurveyResponse[], filter: string): SurveyResponse[] {
  if (filter === "Under 18") {
    return list.filter(function (r: SurveyResponse): boolean { return r.age === "Under 18"; });
  }
  if (filter === "18+") {
    return list.filter(function (r: SurveyResponse): boolean { return r.age !== "Under 18"; });
  }
  return list;
}

export function tally(list: SurveyResponse[], q: Question): { option: string; count: number }[] {
  return q.options.map(function (option: string): { option: string; count: number } {
    const count: number = list.filter(function (r: SurveyResponse): boolean {
      return String(r[q.key]) === option;
    }).length;
    return { option, count };
  });
}

// Upper bound in CAD of each price range, used for the willingness-to-pay curve.
export const priceCeiling: Record<string, number> = {
  "Under $250": 249,
  "$250–349": 349,
  "$350–449": 449,
  "$450+": 600,
};
