import { Link, useLocation } from "react-router-dom";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

export default function Nav() {
  const { pathname } = useLocation();

  return (
    <header className="border-b">
      <NavigationMenu className="mx-auto w-full max-w-7xl px-4 py-2">
        <NavigationMenuList className="justify-start gap-1">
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
    </header>
  );
}
