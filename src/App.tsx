import { useMatch } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import ChatBot from "@/components/layout/ChatBot";
import Footer from "@/components/layout/Footer";
import Main from "@/components/layout/Main";
import ExploreNav from "@/features/explore/ExploreNav";
import ParkNav from "@/features/park/ParkNav";

import "./App.css";

function App() {
  const isParkRoute = useMatch("/parks/*") !== null;
  const isHomeRoute = useMatch("/") !== null;

  return (
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden">
      {isParkRoute ? (
        <ParkNav />
      ) : (
        <ExploreNav />
      )}
      <Main />
      {isHomeRoute && <Footer />}
      {/* <ChatBot /> */}
      <Analytics />
    </div>
  );
}

export default App;
