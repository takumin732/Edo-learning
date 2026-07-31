import { Link } from "react-router-dom";
import { getDailyQuote, getPerson, popularQuotes } from "../utils/quoteUtils";
import { worries } from "../data/categories";
import QuoteCard from "../components/QuoteCard";
import { useAppState } from "../hooks/AppStateContext";

export default function Home() {
  const daily = getDailyQuote();
  const author = getPerson(daily.authorId);
  const { rank, progress } = useAppState();
  const popular = popularQuotes(4).filter((q) => q.id !== daily.id);

  return (
    <div>
      <header className="flex items-center justify-between bg-indigo px-4 py-4 text-washi">
        <div>
          <p className="font-serif-jp text-xl font-semibold tracking-wide">江戸名言集</p>
          <p className="text-[11px] text-washi/70">-温故知新 江戸の智恵-</p>
        </div>
        <Link
          to="/mypage"
          className="rounded-full bg-washi/10 px-3 py-1 text-xs text-washi"
        >
          🏮 {rank.name} ・{progress.points}pt
        </Link>
      </header>

      <section className="px-4 pt-5">
        <p className="mb-2 text-xs font-semibold tracking-wide text-vermillion">
          【今日の一言・{author?.name}】
        </p>
        <Link
          to={`/quotes/${daily.id}`}
          className="block rounded-xl border border-indigo/15 bg-white p-5 shadow-sm"
        >
          <p className="font-serif-jp text-lg leading-relaxed text-sumi">「{daily.text}」</p>
          <p className="mt-3 text-right text-sm text-sumi/60">—— {author?.name}</p>
          <p className="mt-3 text-right text-sm font-semibold text-indigo">
            💡 今日の一言を詳しく見る ＞
          </p>
        </Link>
      </section>

      <section className="mx-4 mt-4 rounded-xl bg-gold/15 p-4">
        <p className="mb-1 text-sm font-semibold text-vermillion">📌 今日の実践アクション</p>
        <p className="text-sm leading-relaxed text-sumi">{daily.todayAction}</p>
      </section>

      <section className="mt-6 px-4">
        <p className="mb-2 text-sm font-semibold text-sumi">🔍 現代の悩みから探す</p>
        <div className="flex flex-wrap gap-2">
          {worries.slice(0, 4).map((w) => (
            <Link
              key={w.id}
              to={`/worry/${w.id}`}
              className="rounded-full border border-vermillion/30 bg-vermillion/10 px-3 py-1.5 text-xs text-vermillion"
            >
              {w.icon} {w.label}
            </Link>
          ))}
        </div>
        <Link to="/worry" className="mt-2 inline-block text-xs text-indigo underline">
          すべてのお悩みを見る
        </Link>
      </section>

      <section className="mt-6 px-4 pb-4">
        <p className="mb-2 text-sm font-semibold text-sumi">📚 新着・人気の江戸の智恵</p>
        <div className="flex flex-col gap-3">
          {popular.map((q) => (
            <QuoteCard key={q.id} quote={q} />
          ))}
        </div>
      </section>
    </div>
  );
}
