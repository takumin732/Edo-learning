export type CategoryId = "business" | "life" | "relationships" | "learning";

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
}

export type WorryId =
  | "work_relationships"
  | "courage"
  | "busy_days"
  | "confidence"
  | "persistence";

export interface Worry {
  id: WorryId;
  label: string;
  icon: string;
  description: string;
}

export interface Person {
  id: string;
  name: string;
  reading: string;
  years: string;
  role: string;
  bio: string;
  emblem: string;
}

export interface Quote {
  id: string;
  text: string;
  authorId: string;
  category: CategoryId;
  tags: string[];
  worryTags: WorryId[];
  modernTranslation: string;
  background: string;
  modernApplication: string;
  todayAction: string;
  popularity: number;
  isNew?: boolean;
}
