import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import ThemeToggle from "../packages/ui/ThemeToggle";

const RootLayout = () => {
  const [isToggled, setIsToggled] = useState(false);
  return (
    <div className="flex max-sm:h-dvh">
      <Sidebar isToggled={isToggled} setIsToggled={setIsToggled} />

      <main
        className={`mx-auto mt-12 min-w-0 flex-1 px-8 max-sm:px-4 ${isToggled ? "overflow-hidden" : ""}`}
      >
        <ThemeToggle />
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
