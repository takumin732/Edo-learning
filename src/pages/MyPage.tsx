import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import QuoteCard from "../components/QuoteCard";
import { useAppState } from "../hooks/AppStateContext";
import { getDailyQuote, getQuote } from "../utils/quoteUtils";
import { RANKS } from "../types/progress";

type Tab = "favorites" | "memos" | "settings";

export default function MyPage() {
  const { favorites, memos, progress, rank, deleteMemo, notification, setNotification } =
    useAppState();
  const [tab, setTab] = useState<Tab>("favorites");
  const [notifyMsg, setNotifyMsg] = useState<string | null>(null);

  const favoriteQuotes = favorites
    .map((id) => getQuote(id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  const progressToNext =
    rank.next !== null
      ? Math.min(100, Math.round(((progress.points - rank.min) / (rank.next - rank.min)) * 100))
      : 100;

  async function handleEnableNotification() {
    if (!("Notification" in window)) {
      setNotifyMsg("このブラウザは通知に対応していません。");
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      setNotification({ ...notification, enabled: true });
      setNotifyMsg("通知を有効にしました。");
    } else {
      setNotification({ ...notification, enabled: false });
      setNotifyMsg("通知が許可されませんでした。");
    }
  }

  function handlePreviewNotification() {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      setNotifyMsg("先に通知を有効にしてください。");
      return;
    }
    const daily = getDailyQuote();
    new Notification("今日の江戸名言", {
      body: `「${daily.text}」`,
      icon: "/favicon.svg",
    });
  }

  return (
    <div>
      <PageHeader title="マイページ（寺子屋）" />

      <section className="border-b border-indigo/10 bg-indigo px-5 py-5 text-washi">
        <p className="text-sm">
          🏮 寺子屋ランク：<span className="font-semibold">{rank.name}</span>（Lv.{rank.level}）
        </p>
        <p className="mt-1 text-xs text-washi/70">
          累計閲覧数：{progress.viewedQuoteIds.length}件 ｜ 連続ログイン：{progress.streak}日 ｜{" "}
          {progress.points}pt
        </p>
        {rank.next !== null ? (
          <div className="mt-3">
            <div className="h-2 w-full rounded-full bg-washi/20">
              <div
                className="h-2 rounded-full bg-gold"
                style={{ width: `${progressToNext}%` }}
              />
            </div>
            <p className="mt-1 text-[11px] text-washi/70">
              次のランク「{RANKS[rank.level]?.name}」まであと{rank.next - progress.points}pt
            </p>
          </div>
        ) : (
          <p className="mt-3 text-[11px] text-gold">最高位に到達しました！</p>
        )}
      </section>

      <div className="flex border-b border-indigo/10 px-4">
        {(
          [
            ["favorites", `お気に入り保存 (${favoriteQuotes.length})`],
            ["memos", `マイメモ (${memos.length})`],
            ["settings", "設定"],
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`-mb-px flex-1 border-b-2 py-2.5 text-xs font-medium ${
              tab === id ? "border-vermillion text-vermillion" : "border-transparent text-sumi/50"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "favorites" ? (
        <section className="px-4 py-4">
          <div className="flex flex-col gap-3">
            {favoriteQuotes.map((q) => (
              <QuoteCard key={q.id} quote={q} />
            ))}
            {favoriteQuotes.length === 0 ? (
              <p className="py-10 text-center text-sm text-sumi/50">
                まだお気に入りがありません。名言詳細で♡を押すと保存されます。
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {tab === "memos" ? (
        <section className="px-4 py-4">
          <div className="flex flex-col gap-3">
            {memos.map((m) => {
              const q = getQuote(m.quoteId);
              if (!q) return null;
              return (
                <div key={m.quoteId} className="rounded-lg border border-indigo/10 bg-white p-4">
                  <Link to={`/quotes/${q.id}`} className="text-xs text-indigo">
                    「{q.text.slice(0, 24)}
                    {q.text.length > 24 ? "…" : ""}」
                  </Link>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-sumi/90">{m.text}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-[11px] text-sumi/40">
                      {new Date(m.updatedAt).toLocaleString("ja-JP")}
                    </p>
                    <button
                      type="button"
                      onClick={() => deleteMemo(m.quoteId)}
                      className="text-[11px] text-vermillion"
                    >
                      削除
                    </button>
                  </div>
                </div>
              );
            })}
            {memos.length === 0 ? (
              <p className="py-10 text-center text-sm text-sumi/50">
                まだメモがありません。名言詳細で実践記録を書いてみましょう。
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {tab === "settings" ? (
        <section className="px-4 py-4">
          <div className="rounded-lg border border-indigo/10 bg-white p-4">
            <p className="text-sm font-semibold text-sumi">🔔 リマインダー通知</p>
            <p className="mt-1 text-xs text-sumi/60">
              設定した時間に「今日の名言」を通知でお届けします（このブラウザでの動作確認用プレビューです）。
            </p>
            <div className="mt-3 flex items-center justify-between">
              <label htmlFor="notify-time" className="text-sm text-sumi">
                通知時刻
              </label>
              <input
                id="notify-time"
                type="time"
                value={notification.time}
                onChange={(e) => setNotification({ ...notification, time: e.target.value })}
                className="rounded border border-indigo/20 px-2 py-1 text-sm"
              />
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={handleEnableNotification}
                className={`flex-1 rounded-full py-2 text-xs font-semibold ${
                  notification.enabled
                    ? "bg-indigo/10 text-indigo"
                    : "bg-indigo text-washi"
                }`}
              >
                {notification.enabled ? "通知：有効" : "通知を有効にする"}
              </button>
              <button
                type="button"
                onClick={handlePreviewNotification}
                className="flex-1 rounded-full border border-indigo/30 py-2 text-xs text-indigo"
              >
                プレビュー送信
              </button>
            </div>
            {notifyMsg ? <p className="mt-2 text-[11px] text-sumi/50">{notifyMsg}</p> : null}
          </div>

          <div className="mt-4 rounded-lg border border-indigo/10 bg-white p-4">
            <p className="text-sm font-semibold text-sumi">🏮 寺子屋ランク一覧</p>
            <ul className="mt-2 flex flex-col gap-1 text-xs text-sumi/70">
              {RANKS.map((r, i) => (
                <li key={r.name} className="flex justify-between">
                  <span>
                    Lv.{i + 1} {r.name}
                  </span>
                  <span>{r.min}pt〜</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </div>
  );
}
