import MenuCard from "./MenuCard";
import image from "../assets/image.jpg"
import image1 from "../assets/image1.jpg"
import image2 from "../assets/image2.jpg"

const Menu = () => {
  return (
    
    <section className="menu">
      <h2>Our Menu</h2>
      <div className="menu-container">

      
          <MenuCard name="Cheese Pizza" desc="Loaded with cheese and fresh toppings." price="₹299" image={image} />
          <MenuCard name="Chicken Burger" desc="Grilled chicken with fresh vegetables." price="₹199" image={image1} />
          <MenuCard name="Healthy Salad" desc="Fresh vegetables and healthy dressing." price="₹149" image={image1} />
      

      
      </div>

    </section>
  );
};

export default Menu;