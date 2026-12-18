import { interviewNames } from "./interviews";

// APA references, copied from the "Marketing assignment" Google Doc.
export type Source = { key: string; text: string; url: string; kind: "primary" | "secondary" };

export const SRC: Record<string, Source> = {
  survey: { key: "SUNLABS, 2026a", kind: "primary", text: "SUNLABS. (2026a). SUNLABS market research survey [Unpublished raw data, Google Forms].", url: "https://docs.google.com/forms/d/e/1FAIpQLSe4U61UZQp_vfWq6Ks2BN3RQwFYfTwVtEX2Px2BVFRWrTI68g/viewform?usp=dialog" },
  responses: { key: "SUNLABS, 2026b", kind: "primary", text: "SUNLABS. (2026b). Survey responses [Unpublished raw data, Google Sheets].", url: "https://docs.google.com/spreadsheets/d/1zLXwASqmCIgThpq7PAFzeKVwho-MKMtDiCt38UlnfEw/edit?gid=41040126" },
  lumon: { key: "SUNLABS, 2026c", kind: "primary", text: "SUNLABS. (2026c). Lumon [Product page].", url: "https://sunlabs-psi.vercel.app/#lumon" },
  flora: { key: "SUNLABS, 2026d", kind: "primary", text: "SUNLABS. (2026d). Flora [Product page].", url: "https://sunlabs-psi.vercel.app/#flora" },
  interviews: { key: "Interviews, 2026", kind: "primary", text: `Interviews (personal communications) with ${interviewNames.slice(0, -1).join(", ")} and ${interviewNames[interviewNames.length - 1]}, 2026. Interview notes in Part 4.`, url: "" },
  apple: { key: "Apple, 2008", kind: "secondary", text: "Apple. (2008, October 14). New MacBook family redefines notebook design [Press release].", url: "https://www.apple.com/ca/newsroom/2008/10/14New-MacBook-Family-Redefines-Notebook-Design/" },
  bdc: { key: "BDC, n.d.", kind: "secondary", text: "BDC. (n.d.). A practical guide to market research to help you make better decisions.", url: "https://www.bdc.ca/en/blog/pages/how-conduct-market-research-small-businesses.aspx" },
  cbs: { key: "CBS News, n.d.", kind: "secondary", text: "CBS News. (n.d.). Conducting market research.", url: "https://www.cbsnews.com/news/conducting-market-research" },
  ecoflow: { key: "EcoFlow Canada, n.d.", kind: "secondary", text: "EcoFlow Canada. (n.d.). Solar generators. Retrieved December 17, 2026.", url: "https://ca.ecoflow.com/collections/solar-generators" },
  health: { key: "Health Canada, n.d.", kind: "secondary", text: "Health Canada. (n.d.). Carbon monoxide: Preventing exposure.", url: "https://www.canada.ca/en/health-canada/services/air-quality/pollutants/carbon-monoxide/preventing-exposure.html" },
  koa: { key: "KOA, 2024", kind: "secondary", text: "Kampgrounds of America. (2024). Camping & outdoor hospitality report: Camping in Canada.", url: "https://koa.com/north-american-camping-report/" },
  ksWhat: { key: "Kickstarter, n.d.-a", kind: "secondary", text: "Kickstarter. (n.d.-a). What is Kickstarter?", url: "https://help.kickstarter.com/en-us/articles/16236556-what-is-kickstarter" },
  ksFees: { key: "Kickstarter, n.d.-b", kind: "secondary", text: "Kickstarter. (n.d.-b). What are the fees?", url: "https://help.kickstarter.com/hc/en-us/articles/115005028634-What-are-the-fees" },
  mm: { key: "MarketsandMarkets, n.d.", kind: "secondary", text: "MarketsandMarkets. (n.d.). Portable power station market: Size and share.", url: "https://www.marketsandmarkets.com/ResearchInsight/size-and-share-of-portable-power-station-market.asp" },
  opCamp: { key: "Ontario Parks, n.d.-a", kind: "secondary", text: "Ontario Parks. (n.d.-a). MacGregor Point Provincial Park: Car camping.", url: "https://www.ontarioparks.ca/park/MacGregorPoint/camping" },
  opGen: { key: "Ontario Parks, n.d.-b", kind: "secondary", text: "Ontario Parks. (n.d.-b). Turn down the noise, turn up the fun: Your guide to generators.", url: "https://blog.ontarioparks.ca/?p=42930" },
  pmr: { key: "Persistence Market Research, n.d.", kind: "secondary", text: "Persistence Market Research. (n.d.). Portable power stations market size, share, and growth forecast 2026–2033.", url: "https://persistencemarketresearch.com/market-research/portable-power-stations-market.asp" },
  sns: { key: "SNS Insider, 2026", kind: "secondary", text: "SNS Insider. (2026). Portable power station market.", url: "https://www.snsinsider.com/reports/portable-power-station-market-3161" },
  scPrices: { key: "Statistics Canada, 2022", kind: "secondary", text: "Statistics Canada. (2022, June 9). Rising prices are affecting the ability to meet day-to-day expenses for most Canadians. The Daily.", url: "https://www150.statcan.gc.ca/n1/daily-quotidien/220609/dq220609a-eng.htm" },
  scOnline: { key: "Statistics Canada, 2021", kind: "secondary", text: "Statistics Canada. (2021). Canadians online in 2020 [Infographic].", url: "https://www150.statcan.gc.ca/n1/pub/11-627-m/11-627-m2021049-eng.htm" },
  scOutdoor: { key: "Statistics Canada, 2023", kind: "secondary", text: "Statistics Canada. (2023, August 17). More Canadians getting active outside.", url: "https://www.statcan.gc.ca/o1/en/plus/4316-more-canadians-getting-active-outside" },
  hdGen: { key: "The Home Depot Canada, n.d.-a", kind: "secondary", text: "The Home Depot Canada. (n.d.-a). Portable generators. Retrieved December 17, 2026.", url: "https://www.homedepot.ca/en/home/categories/outdoors/outdoor-power-equipment/generators/portable-generators.html" },
  hdHistory: { key: "The Home Depot Canada, n.d.-b", kind: "secondary", text: "The Home Depot Canada. (n.d.-b). Our history.", url: "https://homedepot.ca/en/home/corporate-information/history.html" },
};
