import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

export default function NotFound() {
  return (
    <div>
      <PageHeader title="見当たりません" showBack />
      <div className="flex flex-col items-center gap-4 px-6 py-16 text-center text-sumi/70">
        <p className="text-4xl">🏮</p>
        <p>お探しの頁は見つかりませんでした。</p>
        <Link to="/" className="rounded-full bg-indigo px-5 py-2 text-sm text-washi">
          ホームに戻る
        </Link>
      </div>
    </div>
  );
}
