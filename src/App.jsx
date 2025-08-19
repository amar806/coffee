import "./App.css";
import About from "./components/About/About";
import Footer from "./components/Footer/Footer";
import Gallery from "./components/gallery/Gallery";
import Landing from "./components/landing/Landing";
import Navbar from "./components/Navbar/Navbar";
import Services from "./components/Services/Services";

function App() {
  return (
    <>
      <Navbar />
      <Landing />
      <Gallery />
      <About />
      <Services />
      <Footer />
    </>
  );
}

export default App;
