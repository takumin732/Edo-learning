export interface Memo {
  quoteId: string;
  text: string;
  updatedAt: string;
}

export interface ProgressState {
  points: number;
  viewedQuoteIds: string[];
  lastVisit: string | null;
  streak: number;
}

export interface RankInfo {
  name: string;
  level: number;
  min: number;
  next: number | null;
}

export const RANKS: { name: string; min: number }[] = [
  { name: "見習い生", min: 0 },
  { name: "門下生", min: 20 },
  { name: "藩士", min: 50 },
  { name: "名達の学者", min: 100 },
];

export function getRank(points: number): RankInfo {
  let current = RANKS[0];
  let level = 1;
  let next: number | null = RANKS[1]?.min ?? null;
  for (let i = 0; i < RANKS.length; i++) {
    if (points >= RANKS[i].min) {
      current = RANKS[i];
      level = i + 1;
      next = RANKS[i + 1]?.min ?? null;
    }
  }
  return { name: current.name, level, min: current.min, next };
}
