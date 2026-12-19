import { Link, useLocation, useMatch } from "react-router-dom";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { usePark } from "@/Park/usePark";

import Nav from "@/components/layout/Nav";

const TABS = [
  { label: "Overview", path: "" },
  { label: "TBD1", path: "tbd1" },
  { label: "TBD2", path: "tbd2" },
  { label: "TBD3", path: "tbd3" },
];

export default function ParkNav() {
  const { pathname } = useLocation();
  const match = useMatch("/parks/:parkCode/*");
  const { park } = usePark(match?.params.parkCode ?? "");
  const basePath = `/parks/${match?.params.parkCode ?? ""}`;

  return (
    <Nav>
        {/* Left: park name */}
        <div className="flex min-w-0 items-center gap-2 justify-self-start">
          {park && (
            <div className="flex min-w-0 flex-col">
              <div className="flex min-w-0 items-center gap-2">
                <span className="truncate text-lg leading-tight font-semibold">
                  {park.fullName}
                </span>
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
    </Nav>
  );
}
