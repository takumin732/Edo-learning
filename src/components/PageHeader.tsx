import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  showBack?: boolean;
  right?: ReactNode;
}

export default function PageHeader({ title, showBack, right }: PageHeaderProps) {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-indigo/10 bg-indigo px-4 py-3 text-washi">
      <div className="flex min-w-0 items-center gap-2">
        {showBack ? (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="戻る"
            className="rounded px-1 py-1 text-lg leading-none hover:opacity-80"
          >
            ‹
          </button>
        ) : null}
        <h1 className="truncate font-serif-jp text-lg font-semibold tracking-wide">{title}</h1>
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </header>
  );
}
