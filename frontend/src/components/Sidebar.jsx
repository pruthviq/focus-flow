import { Link } from "react-router-dom";
import {
  House,
  SquareCheck,
  CalendarDays,
  Clock,
  FileText,
  Activity,
  Target,
  ChartColumnIncreasing,
  Menu,
} from "lucide-react";

import Logo from "./Logo";

function Sidebar({ isToggled, setIsToggled }) {
  const navLinkStyles =
    "hover:bg-zinc-200 dark:text-zinc-200 text-zinc-800  dark:hover:bg-zinc-800 flex items-center sm:text-sm max-sm:py-3 gap-2 rounded-xl py-2 px-2";
  const modalStyles = "fixed inset-0 z-60 bg-black/30 sm:hidden";

  const navItems = [
    { icon: <House />, name: "Dashboard", to: "/dashboard" },
    { icon: <SquareCheck />, name: "Tasks", to: "/tasks" },
    { icon: <CalendarDays />, name: "Calendar", to: "/dashboard" },
    { icon: <Clock />, name: "Focus Timer", to: "/dashboard" },
    { icon: <FileText />, name: "Notes", to: "/notes" },
    { icon: <Activity />, name: "Habits", to: "/dashboard" },
    { icon: <Target />, name: "Goals", to: "/dashboard" },
    { icon: <ChartColumnIncreasing />, name: "Analytics", to: "/dashboard" },
  ];

  return (
    <div>
      <div
        className={isToggled ? modalStyles : "hidden"}
        onClick={() => {
          setIsToggled(false);
        }}
      ></div>
      <button
        aria-label="Open menu"
        aria-expanded={isToggled}
        className={`fixed top-4 left-4 z-70 sm:hidden ${isToggled ? "hidden" : ""}`}
        onClick={() => {
          setIsToggled(!isToggled);
        }}
      >
        <Menu size={32} />
      </button>
      <aside
        aria-label="Sidebar"
        className={`fixed top-0 left-0 z-80 flex h-dvh min-w-52 flex-col border-r border-zinc-400 bg-zinc-100 px-4 py-4 sm:sticky sm:translate-x-0 dark:bg-zinc-900 ${
          isToggled
            ? "translate-x-0 [transition:translate_300ms_ease,visibility_0ms_linear_0ms]"
            : "invisible -translate-x-full [transition:translate_300ms_ease,visibility_0ms_linear_300ms] sm:visible"
        }`}
      >
        <Logo />
        <nav aria-label="Primary navigation" className="my-4">
          <ul>
            {navItems.map(({ icon, name, to }) => {
              return (
                <li
                  key={name}
                  onClick={() => {
                    setIsToggled(false);
                  }}
                >
                  <Link to={to} className={navLinkStyles}>
                    {icon}
                    <span>{name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <LineBreak />
        <Logo className="mt-auto" />
      </aside>
    </div>
  );
}

export function LineBreak() {
  return <hr className="text-zinc-400 dark:text-zinc-500" />;
}

export default Sidebar;
