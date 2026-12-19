import { Route, Routes } from "react-router-dom";

import ExploreLayout from "@/features/explore/ExploreLayout";
import Overview from "@/features/park/Overview";
import ParkLayout from "@/features/park/ParkLayout";
import UnderConstruction from "@/components/common/UnderConstruction";

export default function Main() {
  return (
    <main className="h-full min-h-0 min-w-0 w-full px-4 py-4 sm:px-6 lg:px-8">
      <div className="glass h-full min-h-0 min-w-0 w-full overflow-hidden">
        <div className="h-full min-h-0 overflow-x-hidden overflow-y-auto p-4 sm:p-6">
          <Routes>
            <Route
              path="/"
              element={<ExploreLayout />}
            />
            <Route path="/parks/:parkCode" element={<ParkLayout />}>
              <Route index element={<Overview />} />
              <Route path="tbd1" element={<UnderConstruction />} />
              <Route path="tbd2" element={<UnderConstruction />} />
              <Route path="tbd3" element={<UnderConstruction />} />
            </Route>
          </Routes>
        </div>
      </div>
    </main>
  );
}
