
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./sections/Home";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import { Analytics } from "@vercel/analytics/react"

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <About />
        <Education />
        <Contact />
      </main>

      <Footer />

      <Analytics />
    </>
  );
}

export default App;
