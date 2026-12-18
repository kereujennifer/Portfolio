
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div
      id="home"
      className="min-h-screen bg-white font-sans text-zinc-900"
    >
      <Navbar />

      <main className="mx-auto max-w-6xl px-6">
        <div className="py-10 sm:py-14">
          <Hero />
        </div>

        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
