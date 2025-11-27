import { NavLink } from "react-router-dom";

export default function Navbar() {
  const active = { fontWeight: "bold", textDecoration: "underline" };

  return (
    <nav style={{ padding: "15px", borderBottom: "1px solid #ccc" }}>
      <NavLink to="/" style={({ isActive }) => (isActive ? active : undefined)}>
        Home
      </NavLink>
      {" | "}
      <NavLink
        to="/about"
        style={({ isActive }) => (isActive ? active : undefined)}
      >
        About
      </NavLink>
      {" | "}
      <NavLink
        to="/contact"
        style={({ isActive }) => (isActive ? active : undefined)}
      >
        Contact
      </NavLink>
    </nav>
  );
}
