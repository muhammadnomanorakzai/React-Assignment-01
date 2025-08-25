import { useState } from "react";
import Header from "./Components/Header/Header";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Services from "./Components/Services/Services";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  return (
    <>
      <Header setCurrentPage={setCurrentPage} />

      <div>
        {currentPage === "home" && <Home />}
        {currentPage === "about" && <About />}
        {currentPage === "contact" && <Contact />}
        {currentPage === "services" && <Services />}
      </div>

      <Footer />
    </>
  );
}

export default App;
