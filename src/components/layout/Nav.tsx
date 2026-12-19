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

  return (
    <header className="sticky top-0 z-50 shrink-0 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="glass grid w-full grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-2">
        {children}

        {/* Right: home (not on Explore), page actions, theme toggle */}
        <div className="flex items-center gap-1 justify-self-end">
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
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
