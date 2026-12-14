import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Tech from "./components/Tech";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { herobg } from "./assets";

function App() {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-[#0b0914] w-full min-h-screen text-white">
        {/* Subtle dark-purple background layer preserving signature visual mood */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat opacity-25 pointer-events-none"
          style={{ backgroundImage: `url(${herobg})` }}
        />
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 bg-gradient-to-b from-[#0b0914]/70 via-[#0b0914]/90 to-[#0b0914] pointer-events-none"
        />

        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Tech />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
