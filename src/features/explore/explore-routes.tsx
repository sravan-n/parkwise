import type { ReactNode } from "react";

import ExploreHome from "./ExploreHome";

export interface ExploreRoute {
  /** Path under /. An empty string is the default (index) page. */
  path: string;
  /** Page rendered for this route. */
  element: ReactNode;
}

/** Explore pages: one entry adds the route. */
export const EXPLORE_ROUTES: ExploreRoute[] = [
  { path: "", element: <ExploreHome /> },
];
