import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { useState } from "react";
import {Outlet} from "react-router-dom";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />
      <main>
        <Outlet  context={{ search, setSearch }} />
      </main>
      <Footer />
    </>
  );
}
export default App;