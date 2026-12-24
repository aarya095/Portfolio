
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./sections/Home";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Projects from "./sections/Projects";
import { Analytics } from "@vercel/analytics/next"

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        {/* <About /> */}
        <Education />
        {/* <Projects /> */}
        <Contact />
      </main>

      <Footer />

      <Analytics />
    </>
  );
}

export default App;
