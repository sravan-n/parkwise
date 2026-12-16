import { Route, Routes } from "react-router-dom";

import Explore from "@/Explore/Explore";
import Favorites from "@/Favorites/Favorites";

export default function Main() {
  return (
    <main className="w-full flex-1 px-4 sm:px-6 lg:px-8 py-6">
      <Routes>
        <Route path="/" element={<Explore />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </main>
  );
}
