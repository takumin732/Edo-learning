import { quotes } from "../data/quotes";
import { people } from "../data/people";
import { categories } from "../data/categories";
import type { CategoryId, Person, Quote, WorryId } from "../types";

export function getPerson(authorId: string): Person | undefined {
  return people.find((p) => p.id === authorId);
}

export function getQuote(id: string): Quote | undefined {
  return quotes.find((q) => q.id === id);
}

export function getQuotesByPerson(authorId: string): Quote[] {
  return quotes.filter((q) => q.authorId === authorId);
}

export function getQuotesByCategory(category: CategoryId): Quote[] {
  return quotes.filter((q) => q.category === category);
}

export function getQuotesByWorry(worry: WorryId): Quote[] {
  return quotes.filter((q) => q.worryTags.includes(worry));
}

export function categoryCount(category: CategoryId): number {
  return getQuotesByCategory(category).length;
}

export function categoryName(category: CategoryId): string {
  return categories.find((c) => c.id === category)?.name ?? category;
}

function dayOfYearSeed(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / 86400000);
}

export function getDailyQuote(date: Date = new Date()): Quote {
  const seed = dayOfYearSeed(date);
  const index = seed % quotes.length;
  return quotes[index];
}

export function searchQuotes(keyword: string): Quote[] {
  const term = keyword.trim().toLowerCase();
  if (!term) return [];
  return quotes.filter((q) => {
    const author = getPerson(q.authorId);
    const haystack = [
      q.text,
      q.modernTranslation,
      q.background,
      q.modernApplication,
      author?.name ?? "",
      ...q.tags,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(term);
  });
}

export function popularQuotes(limit = 5): Quote[] {
  return [...quotes].sort((a, b) => b.popularity - a.popularity).slice(0, limit);
}

export function newQuotes(limit = 5): Quote[] {
  return quotes.filter((q) => q.isNew).slice(0, limit);
}
