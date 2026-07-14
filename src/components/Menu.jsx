const Menu = (props) => {
  return (
    <section className="menu">

      <h2>Our Menu</h2>

      <div className="menu-container">

        <div className="menu-card">
          <img src={props.image}   alt="Pizza"
          />

          <div className="menu-content">
            <h3>{props.name}</h3>
            <p>{props.desc}</p>
            <span className="price">{props.price}</span>
          </div>
        </div>

        <div className="menu-card">
          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
            alt="Burger"
          />

          <div className="menu-content">
            <h3>Chicken Burger</h3>
            <p>Grilled chicken with fresh vegetables.</p>
            <span className="price">₹199</span>
          </div>
        </div>

        <div className="menu-card">
          <img
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500"
            alt="Salad"
          />

          <div className="menu-content">
            <h3>Healthy Salad</h3>
            <p>Fresh vegetables and healthy dressing.</p>
            <span className="price">₹149</span>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Menu;