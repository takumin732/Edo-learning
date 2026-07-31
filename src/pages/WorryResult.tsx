import { useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import QuoteCard from "../components/QuoteCard";
import { worries } from "../data/categories";
import { getQuotesByWorry } from "../utils/quoteUtils";
import type { WorryId } from "../types";
import NotFound from "./NotFound";

export default function WorryResult() {
  const { worryId } = useParams<{ worryId: string }>();
  const worry = worries.find((w) => w.id === worryId);
  if (!worry) return <NotFound />;

  const results = getQuotesByWorry(worry.id as WorryId);

  return (
    <div>
      <PageHeader title={worry.label} showBack />
      <section className="border-b border-indigo/10 bg-indigo/5 px-5 py-5 text-center">
        <span className="text-4xl">{worry.icon}</span>
        <p className="mt-2 text-sm text-sumi/80">{worry.description}</p>
      </section>
      <section className="px-4 py-4">
        <div className="flex flex-col gap-3">
          {results.map((q) => (
            <QuoteCard key={q.id} quote={q} />
          ))}
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-sumi/50">
              該当する名言がまだありません。
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
