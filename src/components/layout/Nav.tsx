import { HomeIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

import { ModeToggle } from "@/components/theme/mode-toggle";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/**
 * Shared navbar shell: sticky header, glass bar and a left | center | right grid.
 * `children` fill the left and center columns; `actions` are page-specific
 * items placed in the right column between Home and the theme toggle.
 */
export default function Nav({
  children,
  actions,
}: {
  children: ReactNode;
  actions?: ReactNode;
}) {
  const { pathname } = useLocation();
  const isParkPage = pathname.startsWith("/parks/");

  return (
    <header className="sticky top-0 z-50 shrink-0 px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className={
          isParkPage
              ? "glass grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 px-4 py-2 [&>*:nth-child(1)]:col-span-2 [&>*:nth-child(1)]:row-start-1 [&>*:nth-child(2)]:col-start-1 [&>*:nth-child(2)]:row-start-2 [&>*:nth-child(2)]:justify-self-start [&>*:nth-child(3)]:col-start-2 [&>*:nth-child(3)]:row-start-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-4 md:[&>*:nth-child(1)]:col-span-1 md:[&>*:nth-child(1)]:row-start-auto md:[&>*:nth-child(2)]:col-start-auto md:[&>*:nth-child(2)]:row-start-auto md:[&>*:nth-child(2)]:justify-self-auto md:[&>*:nth-child(3)]:col-start-auto md:[&>*:nth-child(3)]:row-start-auto"
            : "glass grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 px-4 py-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-4 [&>*:nth-child(1)]:col-start-1 [&>*:nth-child(1)]:row-start-1 [&>*:nth-child(2)]:col-start-2 [&>*:nth-child(2)]:row-start-1 [&>*:nth-child(2)]:justify-self-end [&>*:nth-child(3)]:col-span-2 [&>*:nth-child(3)]:row-start-2 [&>*:nth-child(3)]:justify-self-start sm:[&>*:nth-child(1)]:col-span-1 sm:[&>*:nth-child(1)]:row-start-auto sm:[&>*:nth-child(2)]:col-start-auto sm:[&>*:nth-child(2)]:row-start-auto sm:[&>*:nth-child(2)]:justify-self-auto sm:[&>*:nth-child(3)]:col-span-1 sm:[&>*:nth-child(3)]:row-start-auto sm:[&>*:nth-child(3)]:justify-self-end"
        }
      >
        {children}

        {/* Right: home (not on Explore), page actions, theme toggle */}
        <div className="flex min-w-0 items-center gap-1 justify-self-end max-sm:w-full">
          {pathname !== "/" && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Back to Explore"
                    nativeButton={false}
                    render={<Link to="/" />}
                  />
                }
              >
                <HomeIcon />
              </TooltipTrigger>
              <TooltipContent>Back to Explore</TooltipContent>
            </Tooltip>
          )}
          {actions}
          <div className="contents">
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
