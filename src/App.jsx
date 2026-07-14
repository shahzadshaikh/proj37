import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Chef from "./components/Chef";
import Footer from "./components/Footer";
import "./App.css";
import image from "./assets/image.jpg"
import image1 from "./assets/image1.jpg"

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Menu name="Cheese Pizza" desc="Loaded with cheese and fresh toppings." price="₹299" image={image} />
      {/* <Menu name="Chicken Burger" desc="Grilled chicken with fresh vegetables." price="₹199" image={image1}/> */}
      <Chef />
      <Footer />
    </>
  );
}

export default App;