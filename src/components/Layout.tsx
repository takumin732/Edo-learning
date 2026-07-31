import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import BottomNav from "./BottomNav";
import { useAppState } from "../hooks/AppStateContext";

export default function Layout() {
  const { recordVisit } = useAppState();
  const location = useLocation();

  useEffect(() => {
    recordVisit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen w-full max-w-md flex-col bg-washi shadow-xl">
      <main className="flex-1 pb-20">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
