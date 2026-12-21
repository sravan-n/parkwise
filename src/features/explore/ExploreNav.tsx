import { Link, useLocation } from "react-router-dom";
import { BinocularsIcon } from "lucide-react";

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
              aria-label="Explore"
            >
              <span className="flex items-center gap-1.5">
                <BinocularsIcon aria-hidden="true" />
                <span className="hidden sm:inline">Explore</span>
              </span>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Nav>
  );
}
