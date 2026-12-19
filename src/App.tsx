import { useEffect } from "react";
import { useMatch } from "react-router-dom";

import ChatBot from "@/components/layout/ChatBot";
import Footer from "@/components/layout/Footer";
import Main from "@/components/layout/Main";
import ExploreNav from "@/features/explore/ExploreNav";
import ParkNav from "@/features/park/ParkNav";
import { InitializerService } from "@/services/InitializerService";
import { parkService } from "@/services/ParkService";
import { useStateContext } from "@/context/StateAndParksContext";

import "./App.css";

function App() {
  const isParkRoute = useMatch("/parks/*") !== null;
  const isHomeRoute = useMatch("/") !== null;
  const { stateCode, setParks } = useStateContext();

  useEffect(() => {
    InitializerService.initialize(stateCode)
      .then(() => setParks([...parkService.getParks()]))
      .catch(() => undefined);
  }, [stateCode]);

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
    </div>
  );
}

export default App;
