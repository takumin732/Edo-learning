import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useLocalStorageState } from "./useLocalStorageState";
import type { Memo, ProgressState } from "../types/progress";
import { getRank } from "../types/progress";

interface NotificationSettings {
  enabled: boolean;
  time: string;
}

interface AppStateValue {
  favorites: string[];
  isFavorite: (quoteId: string) => boolean;
  toggleFavorite: (quoteId: string) => void;

  memos: Memo[];
  getMemo: (quoteId: string) => Memo | undefined;
  saveMemo: (quoteId: string, text: string) => void;
  deleteMemo: (quoteId: string) => void;

  progress: ProgressState;
  rank: ReturnType<typeof getRank>;
  recordVisit: () => void;
  recordView: (quoteId: string) => void;

  recentlyViewed: string[];

  notification: NotificationSettings;
  setNotification: (settings: NotificationSettings) => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorageState<string[]>("edo.favorites", []);
  const [memos, setMemos] = useLocalStorageState<Memo[]>("edo.memos", []);
  const [progress, setProgress] = useLocalStorageState<ProgressState>("edo.progress", {
    points: 0,
    viewedQuoteIds: [],
    lastVisit: null,
    streak: 0,
  });
  const [recentlyViewed, setRecentlyViewed] = useLocalStorageState<string[]>(
    "edo.recentlyViewed",
    [],
  );
  const [notification, setNotification] = useLocalStorageState<NotificationSettings>(
    "edo.notification",
    { enabled: false, time: "07:30" },
  );

  const isFavorite = useCallback((quoteId: string) => favorites.includes(quoteId), [favorites]);

  const toggleFavorite = useCallback(
    (quoteId: string) => {
      setFavorites((prev) => {
        const already = prev.includes(quoteId);
        if (already) return prev.filter((id) => id !== quoteId);
        setProgress((p) => ({ ...p, points: p.points + 3 }));
        return [...prev, quoteId];
      });
    },
    [setFavorites, setProgress],
  );

  const getMemo = useCallback((quoteId: string) => memos.find((m) => m.quoteId === quoteId), [memos]);

  const saveMemo = useCallback(
    (quoteId: string, text: string) => {
      setMemos((prev) => {
        const existing = prev.find((m) => m.quoteId === quoteId);
        const entry: Memo = { quoteId, text, updatedAt: new Date().toISOString() };
        if (!existing && text.trim()) {
          setProgress((p) => ({ ...p, points: p.points + 5 }));
        }
        if (!text.trim()) {
          return prev.filter((m) => m.quoteId !== quoteId);
        }
        if (existing) {
          return prev.map((m) => (m.quoteId === quoteId ? entry : m));
        }
        return [...prev, entry];
      });
    },
    [setMemos, setProgress],
  );

  const deleteMemo = useCallback(
    (quoteId: string) => {
      setMemos((prev) => prev.filter((m) => m.quoteId !== quoteId));
    },
    [setMemos],
  );

  const recordVisit = useCallback(() => {
    setProgress((p) => {
      const today = todayKey();
      if (p.lastVisit === today) return p;
      const yesterday = todayKey(new Date(Date.now() - 86400000));
      const continued = p.lastVisit === yesterday;
      return {
        ...p,
        lastVisit: today,
        streak: continued ? p.streak + 1 : 1,
        points: p.points + 2,
      };
    });
  }, [setProgress]);

  const recordView = useCallback(
    (quoteId: string) => {
      setProgress((p) => {
        if (p.viewedQuoteIds.includes(quoteId)) return p;
        return { ...p, viewedQuoteIds: [...p.viewedQuoteIds, quoteId], points: p.points + 1 };
      });
      setRecentlyViewed((prev) => {
        const next = [quoteId, ...prev.filter((id) => id !== quoteId)];
        return next.slice(0, 10);
      });
    },
    [setProgress, setRecentlyViewed],
  );

  const rank = useMemo(() => getRank(progress.points), [progress.points]);

  const value: AppStateValue = {
    favorites,
    isFavorite,
    toggleFavorite,
    memos,
    getMemo,
    saveMemo,
    deleteMemo,
    progress,
    rank,
    recordVisit,
    recordView,
    recentlyViewed,
    notification,
    setNotification,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
