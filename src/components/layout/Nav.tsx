import { CircleUserIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

export default function Nav() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-2xl border border-white/30 bg-background/60 px-4 py-2 shadow-lg ring-1 ring-black/5 backdrop-blur-xl backdrop-saturate-150 supports-[not(backdrop-filter)]:bg-background/95 dark:border-white/10 dark:ring-white/5">
        {/* Left: title */}
        <Link to="/" className="justify-self-start text-lg font-semibold">
          Parkwise
        </Link>

        {/* Center: navigation links */}
        <NavigationMenu>
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuLink
                active={pathname === "/"}
                render={<Link to="/" />}
              >
                Explore
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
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
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right: profile */}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Profile"
          className="justify-self-end"
        >
          <CircleUserIcon />
        </Button>
      </div>
    </header>
  );
}
