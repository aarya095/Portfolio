
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./sections/Home";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import { Analytics } from "@vercel/analytics/react"

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <Education />
        <Contact />
      </main>

      <Footer />

      <Analytics />
    </>
  );
}

export default App;
