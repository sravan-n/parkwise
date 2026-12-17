import { useMatch } from "react-router-dom";

import Footer from "@/components/layout/Footer";
import Main from "@/components/layout/Main";
import Nav from "@/components/layout/Nav";
import ParkNav from "@/components/layout/ParkNav";

import "./App.css";

function App() {
  const isParkRoute = useMatch("/parks/*") !== null;

  return (
    <div className="flex min-h-svh flex-col">
      {isParkRoute ? <ParkNav /> : <Nav />}
      <Main />
      <Footer />
    </div>
  );
}

export default App;
