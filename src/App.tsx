import Footer from "@/components/layout/Footer";
import Main from "@/components/layout/Main";
import Nav from "@/components/layout/Nav";

import "./App.css";

function App() {
  return (
    <div className="flex min-h-svh flex-col">
      <Nav />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
