const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-text">
        <h1>Welcome To Foodie Restaurant</h1>

        <p>
          Fresh ingredients, delicious meals and unforgettable dining
          experience.
        </p>

        <button>Order Now</button>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600"
          alt="Food"
        />
      </div>

    </section>
  );
};

export default Hero;