import { useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import QuoteCard from "../components/QuoteCard";
import { people } from "../data/people";
import { getQuotesByPerson } from "../utils/quoteUtils";
import NotFound from "./NotFound";

export default function PersonProfile() {
  const { personId } = useParams<{ personId: string }>();
  const person = people.find((p) => p.id === personId);
  if (!person) return <NotFound />;

  const quotes = getQuotesByPerson(person.id);

  return (
    <div>
      <PageHeader title={person.name} showBack />
      <section className="flex flex-col items-center gap-2 border-b border-indigo/10 bg-white px-6 py-6 text-center">
        <span className="text-4xl">{person.emblem}</span>
        <h2 className="font-serif-jp text-xl font-semibold text-sumi">{person.name}</h2>
        <p className="text-xs text-sumi/50">
          {person.reading}・{person.years}
        </p>
        <p className="text-xs text-indigo">{person.role}</p>
        <p className="mt-2 text-left text-sm leading-relaxed text-sumi/80">{person.bio}</p>
      </section>

      <section className="px-4 py-4">
        <p className="mb-2 text-sm font-semibold text-sumi">名言（{quotes.length}件）</p>
        <div className="flex flex-col gap-3">
          {quotes.map((q) => (
            <QuoteCard key={q.id} quote={q} />
          ))}
        </div>
      </section>
    </div>
  );
}
