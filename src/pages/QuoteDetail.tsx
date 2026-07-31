import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { getPerson, getQuote } from "../utils/quoteUtils";
import { useAppState } from "../hooks/AppStateContext";
import { generateQuoteCard, shareOrDownloadCard } from "../utils/shareCard";
import NotFound from "./NotFound";

export default function QuoteDetail() {
  const { quoteId } = useParams<{ quoteId: string }>();
  const quote = quoteId ? getQuote(quoteId) : undefined;
  const { isFavorite, toggleFavorite, getMemo, saveMemo, recordView } = useAppState();

  const [memoText, setMemoText] = useState("");
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);
  const saveTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!quote) return;
    recordView(quote.id);
    const existing = getMemo(quote.id);
    setMemoText(existing?.text ?? "");
    setSavedAt(existing?.updatedAt ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quote?.id]);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  if (!quote) return <NotFound />;
  const author = getPerson(quote.authorId);
  const favored = isFavorite(quote.id);

  function handleMemoChange(text: string) {
    setMemoText(text);
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      if (!quote) return;
      saveMemo(quote.id, text);
      setSavedAt(new Date().toISOString());
    }, 800);
  }

  function toggleSpeech() {
    if (!("speechSynthesis" in window) || !quote) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const text = [
      quote.text,
      `現代語訳。${quote.modernTranslation}`,
      `背景と歴史的文脈。${quote.background}`,
      `現代への応用。${quote.modernApplication}`,
    ].join("。");
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  }

  async function handleShare() {
    if (!quote) return;
    setShareStatus("画像を生成中...");
    const dataUrl = generateQuoteCard(quote, author);
    if (!dataUrl) {
      setShareStatus("画像の生成に失敗しました");
      return;
    }
    const result = await shareOrDownloadCard(
      dataUrl,
      `edo-meigen-${quote.id}.png`,
      `${quote.text} —— ${author?.name ?? ""} #江戸名言集`,
    );
    setShareStatus(result === "shared" ? "共有しました" : "画像をダウンロードしました");
    window.setTimeout(() => setShareStatus(null), 3000);
  }

  return (
    <div>
      <PageHeader
        title={author?.name ?? "名言詳細"}
        showBack
        right={
          <button
            type="button"
            onClick={() => toggleFavorite(quote.id)}
            aria-label="お気に入り"
            className={`text-2xl ${favored ? "text-vermillion" : "text-washi/60"}`}
          >
            {favored ? "♥" : "♡"}
          </button>
        }
      />

      <section className="border-b border-indigo/10 bg-white px-6 py-8 text-center">
        <p className="font-serif-jp text-2xl leading-relaxed text-sumi">「{quote.text}」</p>
        {author ? (
          <Link to={`/people/${author.id}`} className="mt-4 inline-block text-sm text-indigo">
            —— {author.emblem} {author.name}
          </Link>
        ) : null}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={toggleSpeech}
            className={`rounded-full border px-4 py-1.5 text-xs ${
              speaking
                ? "border-vermillion bg-vermillion text-washi"
                : "border-indigo/30 text-indigo"
            }`}
          >
            {speaking ? "■ 停止" : "🔊 読み上げる"}
          </button>
        </div>
      </section>

      <section className="border-b border-indigo/10 px-5 py-4">
        <p className="mb-1 text-sm font-semibold text-vermillion">📖 現代語訳</p>
        <p className="text-sm leading-relaxed text-sumi/90">{quote.modernTranslation}</p>
      </section>

      <section className="border-b border-indigo/10 px-5 py-4">
        <p className="mb-1 text-sm font-semibold text-vermillion">📜 背景と歴史的文脈</p>
        <p className="text-sm leading-relaxed text-sumi/90">{quote.background}</p>
      </section>

      <section className="border-b border-indigo/10 px-5 py-4">
        <p className="mb-1 text-sm font-semibold text-vermillion">🏢 現代への応用</p>
        <p className="text-sm leading-relaxed text-sumi/90">{quote.modernApplication}</p>
      </section>

      <section className="border-b border-indigo/10 bg-gold/10 px-5 py-4">
        <p className="mb-1 text-sm font-semibold text-vermillion">📌 今日の実践アクション</p>
        <p className="text-sm leading-relaxed text-sumi/90">{quote.todayAction}</p>
      </section>

      <section className="border-b border-indigo/10 px-5 py-4">
        <p className="mb-2 text-sm font-semibold text-sumi">✍️ マイメモ・実践記録</p>
        <textarea
          value={memoText}
          onChange={(e) => handleMemoChange(e.target.value)}
          placeholder="今日感じたことや実践をメモ入力..."
          rows={4}
          className="w-full rounded-lg border border-indigo/20 bg-white p-3 text-sm outline-none focus:border-indigo"
        />
        <p className="mt-1 text-right text-[11px] text-sumi/40">
          {savedAt ? `保存済み ${new Date(savedAt).toLocaleString("ja-JP")}` : "未保存"}
        </p>
      </section>

      <section className="px-5 py-5">
        <button
          type="button"
          onClick={handleShare}
          className="w-full rounded-full bg-vermillion py-3 text-sm font-semibold text-washi shadow"
        >
          📤 江戸名言カードを画像でシェアする
        </button>
        {shareStatus ? (
          <p className="mt-2 text-center text-xs text-sumi/60">{shareStatus}</p>
        ) : null}
      </section>
    </div>
  );
}
