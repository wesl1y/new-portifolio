import { education, experiences, profile, projects, skillGroups } from "@/data/portfolio";
import { englishPortfolio } from "@/data/portfolio.en";
import type { Locale } from "@/lib/locale";

type PortfolioContent = { profile: typeof profile; projects: typeof projects; experiences: typeof experiences; education: typeof education; skillGroups: typeof skillGroups };

export const portfolioContent: Record<Locale, PortfolioContent> = {
  en: englishPortfolio,
  pt: { profile, projects, experiences, education, skillGroups },
};
