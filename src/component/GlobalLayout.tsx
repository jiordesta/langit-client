import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../config/redux/store";
import { setDevice, Device } from "../config/redux/reducers/config";
import { isMobile } from "react-device-detect";

type GlobalLayoutProps = {
  children: React.ReactNode;
  isAuthenticationRequired?: boolean;
  showLoader?: boolean;
  showNavigation?: boolean;
  showLeaderBoard?: boolean;
};

export default function GlobalLayout({
  children,
  showNavigation = false,
  showLeaderBoard = false,
}: GlobalLayoutProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { device } = useSelector((state: RootState) => state.config);

  useEffect(() => {
    dispatch(setDevice(isMobile));
  }, [isMobile, dispatch]);

  return (
    <main
      className={`
        h-screen
        w-full
        relative
        text-light
        bg-primary
        flex flex-col
        ${device === Device.MOBILE ? "p-2 text-[10px]" : "p-2 md:p-4 lg:p-4 text-[12px]"}
      `}
    >
      {/* 1. Header (Fixed 4rem / h-16 height) */}
      <header className="w-full h-16 shrink-0 flex items-center bg-amber-400">
        header
      </header>

      {/* 2. Main Body Workspace area (Fills out exactly the remaining screen area) */}
      <div className="w-full h-[calc(100vh-4rem)] flex flex-col-reverse md:flex-row overflow-hidden relative">
        {/* Navigation panel */}
        {showNavigation && (
          <nav className="w-full h-16 md:h-full md:w-40 shrink-0 bg-red-400">
            navigation
          </nav>
        )}

        {/* Dynamic Center Stage Content Viewport */}
        <div className="flex-1 h-full overflow-y-auto bg-green-400">
          {children}
        </div>

        {/* Optional Leaderboard sidebar layout view */}
        {showLeaderBoard && (
          <aside className="w-full h-16 md:h-full md:w-40 shrink-0 bg-blue-500">
            leaderboard
          </aside>
        )}
      </div>
    </main>
  );
}
