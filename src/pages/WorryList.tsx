import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { worries } from "../data/categories";
import { getQuotesByWorry } from "../utils/quoteUtils";

export default function WorryList() {
  return (
    <div>
      <PageHeader title="お悩み相談" showBack />
      <section className="px-4 py-4">
        <p className="mb-4 text-sm text-sumi/70">
          今の気持ちに近いものを選ぶと、寄り添う江戸の智恵をご紹介します。
        </p>
        <div className="flex flex-col gap-3">
          {worries.map((w) => (
            <Link
              key={w.id}
              to={`/worry/${w.id}`}
              className="flex items-center gap-3 rounded-xl border border-indigo/10 bg-white p-4 shadow-sm"
            >
              <span className="text-3xl">{w.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-sumi">{w.label}</p>
                <p className="mt-0.5 text-xs text-sumi/50">{w.description}</p>
              </div>
              <span className="text-xs text-sumi/40">
                {getQuotesByWorry(w.id).length}件 ›
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
