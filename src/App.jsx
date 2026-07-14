import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Chef from "./components/Chef";
import Footer from "./components/Footer";
import "./App.css";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Menu  />
      
      <Chef />
      <Footer />
    </>
  );
}

export default App;