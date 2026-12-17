import { useMatch } from "react-router-dom";

import ChatBot from "@/components/layout/ChatBot";
import Footer from "@/components/layout/Footer";
import Main from "@/components/layout/Main";
import Nav from "@/components/layout/Nav";
import ParkNav from "@/components/layout/ParkNav";

import "./App.css";

function App() {
  const isParkRoute = useMatch("/parks/*") !== null;

  return (
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden">
      {isParkRoute ? <ParkNav /> : <Nav />}
      <Main />
      <Footer />
      <ChatBot />
    </div>
  );
}

export default App;
