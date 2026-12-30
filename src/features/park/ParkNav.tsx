import { Link, useLocation, useMatch } from "react-router-dom";
import { NewspaperIcon, TriangleAlertIcon } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { useStateContext } from "@/context/StateAndParksContext";

import Nav from "@/components/layout/Nav";
import { PARK_ROUTES } from "./park-routes";


export default function ParkNav() {
  const { pathname } = useLocation();
  const match = useMatch("/parks/:parkCode/*");
  const { park } = useStateContext();
  const basePath = `/parks/${match?.params.parkCode ?? ""}`;

  return (
    <Nav>
        {/* Left: park name */}
      <div className="flex min-w-0 max-w-full items-center gap-2 justify-self-start">
          {park && (
            <div className="flex min-w-0 flex-col">
              <div className="flex min-w-0 items-center gap-2">
              <span className="text-sm leading-tight font-semibold wrap-break-words sm:text-lg">
                  {park.fullName}
                </span>
              </div>
            <span className="text-xs wrap-break-words text-muted-foreground">
                {park.states}
              </span>
            </div>
          )}
        </div>

        {/* Center: park navigation links */}
        <NavigationMenu>
          <NavigationMenuList className="gap-1">
            {PARK_ROUTES.map((tab) => {
              const to = tab.path ? `${basePath}/${tab.path}` : basePath;
              return (
                <NavigationMenuItem key={tab.label}>
                  <NavigationMenuLink
                    active={pathname === to}
                    render={<Link to={to} />}
                    aria-label={tab.label}
                  >
                    <span className="flex items-center gap-1.5">
                      {tab.label === "Alerts" ? (
                        <TriangleAlertIcon aria-hidden="true" />
                      ) : (
                        <NewspaperIcon aria-hidden="true" />
                      )}
                      <span
                        className={
                          pathname === to
                            ? "inline"
                            : "hidden sm:inline"
                        }
                      >
                        {tab.label}
                      </span>
                    </span>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>
    </Nav>
  );
}
