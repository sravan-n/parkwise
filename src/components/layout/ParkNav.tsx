import { HomeIcon } from "lucide-react";
import { Link, useLocation, useMatch } from "react-router-dom";

import { ModeToggle } from "@/components/mode-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { parkService } from "@/services/ParkService";

import NavSearch from "./NavSearch";

const TABS = [
  { label: "Overview", path: "" },
  { label: "TBD1", path: "tbd1" },
  { label: "TBD2", path: "tbd2" },
  { label: "TBD3", path: "tbd3" },
];

export default function ParkNav() {
  const { pathname } = useLocation();
  const match = useMatch("/parks/:parkId/*");
  const park = parkService
    .getParks()
    .find((park) => park.id === (match?.params.parkId ?? ""));
  const basePath = `/parks/${match?.params.parkId ?? ""}`;

  return (
    <header className="sticky top-0 z-50 shrink-0 px-4 sm:px-6 lg:px-8 pt-4">
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-4 glass px-4 py-2">
        {/* Left: home and park name */}
        <div className="flex min-w-0 items-center gap-2 justify-self-start">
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
          {park && (
            <div className="flex min-w-0 flex-col">
              <div className="flex min-w-0 items-center gap-2">
                <span className="truncate text-lg leading-tight font-semibold">
                  {park.name}
                </span>
                {park.designation && (
                  <Badge className="shrink-0">{park.designation}</Badge>
                )}
                {park.closed && (
                  <Badge variant="destructive" className="shrink-0">
                    Closed
                  </Badge>
                )}
              </div>
              <span className="truncate text-xs text-muted-foreground">
                {park.state}
              </span>
            </div>
          )}
        </div>

        {/* Center: park navigation links */}
        <NavigationMenu>
          <NavigationMenuList className="gap-1">
            {TABS.map((tab) => {
              const to = tab.path ? `${basePath}/${tab.path}` : basePath;
              return (
                <NavigationMenuItem key={tab.label}>
                  <NavigationMenuLink
                    active={pathname === to}
                    render={<Link to={to} />}
                  >
                    {tab.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right: search and theme toggle */}
        <div className="flex items-center gap-1 justify-self-end">
          <NavSearch />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
