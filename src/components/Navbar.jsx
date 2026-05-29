import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav>
      <NavLink to="/">Logo</NavLink>
      <div className="navlinks">
        <NavLink
          className={({ isActive }) => (isActive ? "active-link" : "")}
          to="/about"
        >
          about
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? "active-link" : "")}
          to="/products"
        >
          products
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? "active-link" : "")}
          to="/contact"
        >
          contact
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? "active-link" : "")}
          to="/settings"
        >
          settings
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
