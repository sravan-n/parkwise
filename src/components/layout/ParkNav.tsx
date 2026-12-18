import { Link, useLocation, useMatch } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { parkService } from "@/services/ParkService";

import NavActions from "./NavActions";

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
        {/* Left: park name */}
        <div className="flex min-w-0 items-center gap-2 justify-self-start">
          {park && (
            <div className="flex min-w-0 flex-col">
              <div className="flex min-w-0 items-center gap-2">
                <span className="truncate text-lg leading-tight font-semibold">
                  {park.fullName}
                </span>
                {park.designation && (
                  <Badge className="shrink-0">{park.designation}</Badge>
                )}
              </div>
              <span className="truncate text-xs text-muted-foreground">
                {park.states}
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

        {/* Right: home, search and theme toggle */}
        <div className="flex items-center gap-1 justify-self-end">
          <NavActions />
        </div>
      </div>
    </header>
  );
}
