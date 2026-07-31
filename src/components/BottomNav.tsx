import { NavLink } from "react-router-dom";

const tabs = [
  { to: "/", label: "ホーム", icon: "🏠" },
  { to: "/search", label: "一覧/検索", icon: "🔍" },
  { to: "/mypage", label: "マイページ", icon: "🏮" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 z-20 w-full max-w-md border-t border-indigo/10 bg-washi/95 backdrop-blur">
      <ul className="flex">
        {tabs.map((tab) => (
          <li key={tab.to} className="flex-1">
            <NavLink
              to={tab.to}
              end={tab.to === "/"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2.5 text-xs transition-colors ${
                  isActive ? "text-vermillion font-semibold" : "text-sumi/50"
                }`
              }
            >
              <span className="text-lg leading-none">{tab.icon}</span>
              {tab.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
