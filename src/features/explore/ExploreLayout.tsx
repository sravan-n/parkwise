import { Route, Routes } from "react-router-dom";

import { EXPLORE_ROUTES } from "./explore-routes";

export default function ExploreLayout() {
  return (
    <Routes>
      {EXPLORE_ROUTES.map((route) =>
        route.path ? (
          <Route key={route.path} path={route.path} element={route.element} />
        ) : (
          <Route key="index" index element={route.element} />
        ),
      )}
    </Routes>
  );
}
