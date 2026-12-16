import { Link, Route, Routes, useLocation } from "react-router-dom";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import "./App.css";
import Explore from "./Explore/Explore";
import Favorites from "./Favorites/Favorites";

function App() {
  const { pathname } = useLocation();

  return (
    <div>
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

      <Routes>
        <Route path="/" element={<Explore />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </div>
  );
}

export default App;
