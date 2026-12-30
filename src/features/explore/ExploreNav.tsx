import { useState } from "react";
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
  const [searchOpen, setSearchOpen] = useState(false);
  // Below `sm` an open search takes over the whole bar.
  const takeover = pathname === "/" && searchOpen;

  return (
    <Nav
      actionsExpanded={takeover}
      actions={
        pathname === "/" && (
          <>
            <ParkSearch open={searchOpen} onOpenChange={setSearchOpen} />
            <div className={searchOpen ? "max-sm:hidden" : "contents"}>
              <StateFilter />
            </div>
          </>
        )
      }
    >
      {/* Left: title */}
      <Link
        to="/"
        className={`flex items-center gap-1 justify-self-start text-lg font-semibold ${takeover ? "max-sm:hidden" : ""}`}
      >
        <img
          src="/logo.png"
          alt=""
          className="h-6 w-9 object-contain sm:h-8 sm:w-12"
        />
        <span>Parkwise</span>
      </Link>

      {/* Center: navigation links */}
      {/* Hidden on mobile: the logo already links to Explore and the bar is too narrow */}
      <NavigationMenu className="max-sm:hidden">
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
