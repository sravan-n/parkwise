import { CircleUserIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import NavFilters from "./NavFilters";
import NavSearch from "./NavSearch";

export default function Nav() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 shrink-0 px-4 sm:px-6 lg:px-8 pt-4">
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-4 glass px-4 py-2">
        {/* Left: title */}
        <Link to="/" className="justify-self-start text-lg font-semibold">
          Parkwise
        </Link>

        {/* Center: navigation links */}
        <NavigationMenu>
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuLink
                active={pathname === "/" || pathname.startsWith("/parks")}
                render={<Link to="/" />}
              >
                Explore
              </NavigationMenuLink>
            </NavigationMenuItem>
            {/* <NavigationMenuItem>
              <NavigationMenuLink
                active={pathname === "/favorites"}
                render={<Link to="/favorites" />}
              >
                Favorites
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                aria-disabled="true"
                className="pointer-events-none text-muted-foreground"
                tabIndex={-1}
              >
                My Trips
              </NavigationMenuLink>
            </NavigationMenuItem> */}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right: filters (home only), search, theme toggle and profile */}
        <div className="flex items-center gap-1 justify-self-end">
          {pathname === "/" && (
            <NavFilters />
          )}
          <NavSearch />
          <ModeToggle />
          <Button variant="ghost" size="icon" aria-label="Profile">
            <CircleUserIcon />
          </Button>
        </div>
      </div>
    </header>
  );
}
