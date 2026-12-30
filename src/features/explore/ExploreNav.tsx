import { Link, useLocation } from "react-router-dom";
import { BinocularsIcon } from "lucide-react";
import Nav from "@/components/layout/Nav";
import ParkSearch from "./ParkSearch";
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
    <Nav
      actions={
        pathname === "/" && (
          <>
            <ParkSearch />
            <div className="contents">
              <StateFilter />
            </div>
          </>
        )
      }
    >
      {/* Left: title */}
      <Link
        to="/"
        className="flex items-center gap-1 justify-self-start text-lg font-semibold"
      >
        <img
          src="/logo.png"
          alt=""
          className="h-6 w-9 object-contain sm:h-8 sm:w-12"
        />
        <span>Parkwise</span>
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
