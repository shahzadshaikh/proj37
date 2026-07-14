const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src="https://picsum.photos/60" alt="Restaurant Logo" />
        <h2>Foodie</h2>
      </div>

      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Menu</a></li>
        <li><a href="#">Chef</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;