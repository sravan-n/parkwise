import { Route, Routes } from "react-router-dom";

import Explore from "@/Explore/Explore";
import Favorites from "@/Favorites/Favorites";

export default function Main() {
  return (
    <main className="flex w-full flex-1 px-4 py-4 sm:px-6 lg:px-8">
      <div className="glass flex-1 p-4 sm:p-6">
        <Routes>
          <Route path="/" element={<Explore />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </div>
    </main>
  );
}
