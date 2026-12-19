import type { ReactNode } from "react";

import UnderConstruction from "@/components/common/UnderConstruction";

import Alerts from "./Alerts";
import Overview from "./Overview";

export interface ParkRoute {
  /** Tab label shown in the park navbar. */
  label: string;
  /** Path under /parks/:parkCode. An empty string is the default (index) tab. */
  path: string;
  /** Page rendered for this tab. */
  element: ReactNode;
}

/** Park tabs: one entry adds both the route and its navbar link. */
export const PARK_ROUTES: ParkRoute[] = [
  { label: "Overview", path: "", element: <Overview /> },
  { label: "Alerts", path: "alerts", element: <Alerts /> },
  // { label: "TBD2", path: "tbd2", element: <UnderConstruction /> },
  // { label: "TBD3", path: "tbd3", element: <UnderConstruction /> },
];
