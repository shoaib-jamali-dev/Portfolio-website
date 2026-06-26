import React from "react";
import NavBar from "./pages/NavBar";
import Hero from "./pages/Hero";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Footer from "./pages/Footer";

const App = () => {
  return (
    <div>
      <NavBar />
      <Hero />
      <Skills/>
      <Projects />
      <Footer/>
    </div>
  );
};

export default App;
