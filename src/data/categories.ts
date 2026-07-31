import type { Category, Worry } from "../types";

export const categories: Category[] = [
  { id: "business", name: "ビジネス・経済", icon: "💼" },
  { id: "life", name: "生き方・哲学", icon: "🌱" },
  { id: "relationships", name: "人間関係・処世術", icon: "🤝" },
  { id: "learning", name: "学習・努力", icon: "🎯" },
];

export const worries: Worry[] = [
  {
    id: "work_relationships",
    label: "職場の人間関係に疲れた",
    icon: "🤝",
    description: "人との関わりに疲れたときに寄り添う江戸の智恵です。",
  },
  {
    id: "courage",
    label: "新しい挑戦をする勇気が出ない",
    icon: "🔥",
    description: "一歩を踏み出す勇気をくれる、志の言葉です。",
  },
  {
    id: "busy_days",
    label: "日々の忙しさに追われている",
    icon: "🌀",
    description: "忙しい毎日の中で、心を整えるための言葉です。",
  },
  {
    id: "confidence",
    label: "自分に自信が持てない",
    icon: "🌸",
    description: "自分を信じる力を取り戻すための言葉です。",
  },
  {
    id: "persistence",
    label: "物事が長く続かない",
    icon: "🪴",
    description: "小さな積み重ねの大切さを説く言葉です。",
  },
];
