import { HomeIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// import NavSearch from "./NavSearch";

export default function NavActions() {
  const { pathname } = useLocation();

  return (
    <>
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
      {/* TODO - Search Bar
      <NavSearch /> */}
      <ModeToggle />
    </>
  );
}
