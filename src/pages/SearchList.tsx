import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import QuoteCard from "../components/QuoteCard";
import { categories } from "../data/categories";
import { people } from "../data/people";
import {
  categoryCount,
  categoryName,
  getQuotesByCategory,
  searchQuotes,
} from "../utils/quoteUtils";
import type { CategoryId } from "../types";

type Tab = "category" | "person";

export default function SearchList() {
  const [keyword, setKeyword] = useState("");
  const [tab, setTab] = useState<Tab>("category");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);

  const searchResults = useMemo(() => searchQuotes(keyword), [keyword]);
  const categoryQuotes = selectedCategory ? getQuotesByCategory(selectedCategory) : [];

  return (
    <div>
      <PageHeader title="一覧・検索" />

      <div className="px-4 pt-4">
        <div className="flex items-center gap-2 rounded-full border border-indigo/20 bg-white px-3 py-2">
          <span>🔍</span>
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="キーワードで名言を検索..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-sumi/40"
          />
          {keyword ? (
            <button
              type="button"
              onClick={() => setKeyword("")}
              className="text-sumi/40"
              aria-label="クリア"
            >
              ×
            </button>
          ) : null}
        </div>
      </div>

      {keyword ? (
        <section className="px-4 pt-4 pb-6">
          <p className="mb-2 text-xs text-sumi/60">{searchResults.length}件見つかりました</p>
          <div className="flex flex-col gap-3">
            {searchResults.map((q) => (
              <QuoteCard key={q.id} quote={q} />
            ))}
            {searchResults.length === 0 ? (
              <p className="py-10 text-center text-sm text-sumi/50">
                該当する名言が見つかりませんでした。
              </p>
            ) : null}
          </div>
        </section>
      ) : (
        <>
          <div className="mt-4 flex border-b border-indigo/10 px-4">
            {(
              [
                ["category", "カテゴリ"],
                ["person", "人物別"],
              ] as [Tab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTab(id);
                  setSelectedCategory(null);
                }}
                className={`-mb-px flex-1 border-b-2 py-2 text-sm font-medium ${
                  tab === id
                    ? "border-vermillion text-vermillion"
                    : "border-transparent text-sumi/50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "category" && !selectedCategory ? (
            <section className="px-4 pt-4">
              <p className="mb-2 text-sm font-semibold text-sumi">📂 カテゴリから選ぶ</p>
              <ul className="flex flex-col divide-y divide-indigo/10 rounded-lg border border-indigo/10 bg-white">
                {categories.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(c.id)}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm"
                    >
                      <span>
                        {c.icon} {c.name}
                      </span>
                      <span className="text-sumi/50">{categoryCount(c.id)}件 ›</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {tab === "category" && selectedCategory ? (
            <section className="px-4 pt-4 pb-6">
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="mb-3 text-xs text-indigo underline"
              >
                ‹ カテゴリ一覧に戻る
              </button>
              <p className="mb-2 text-sm font-semibold text-sumi">
                {categoryName(selectedCategory)}（{categoryQuotes.length}件）
              </p>
              <div className="flex flex-col gap-3">
                {categoryQuotes.map((q) => (
                  <QuoteCard key={q.id} quote={q} />
                ))}
              </div>
            </section>
          ) : null}

          {tab === "person" ? (
            <section className="px-4 pt-4 pb-6">
              <p className="mb-2 text-sm font-semibold text-sumi">👤 主な思想家・実業家</p>
              <div className="grid grid-cols-2 gap-3">
                {people.map((p) => (
                  <Link
                    key={p.id}
                    to={`/people/${p.id}`}
                    className="flex flex-col items-center gap-1 rounded-lg border border-indigo/10 bg-white p-4 text-center"
                  >
                    <span className="text-2xl">{p.emblem}</span>
                    <span className="text-sm font-semibold text-sumi">{p.name}</span>
                    <span className="text-[11px] text-sumi/50">{p.role}</span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}
