import { Link } from "react-router-dom";
import type { Quote } from "../types";
import { getPerson, categoryName } from "../utils/quoteUtils";
import { useAppState } from "../hooks/AppStateContext";

export default function QuoteCard({ quote }: { quote: Quote }) {
  const author = getPerson(quote.authorId);
  const { isFavorite, toggleFavorite } = useAppState();
  const favored = isFavorite(quote.id);

  return (
    <Link
      to={`/quotes/${quote.id}`}
      className="block rounded-lg border border-indigo/10 bg-white/70 p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-serif-jp text-[15px] leading-relaxed text-sumi">「{quote.text}」</p>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(quote.id);
          }}
          aria-label="お気に入り"
          className={`shrink-0 text-lg ${favored ? "text-vermillion" : "text-sumi/30"}`}
        >
          {favored ? "♥" : "♡"}
        </button>
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-sumi/60">
        <span>
          {author?.emblem} {author?.name ?? "不明"}
        </span>
        <span className="rounded-full bg-indigo/10 px-2 py-0.5 text-indigo">
          {categoryName(quote.category)}
        </span>
      </div>
    </Link>
  );
}
