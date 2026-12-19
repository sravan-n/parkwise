import { Link, useLocation } from "react-router-dom";

import Nav from "@/components/layout/Nav";
import StateFilter from "./StateFilter";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

export default function ExploreNav() {
  const { pathname } = useLocation();

  return (
    <Nav actions={pathname === "/" && <StateFilter />}>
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
        </NavigationMenuList>
      </NavigationMenu>
    </Nav>
  );
}
