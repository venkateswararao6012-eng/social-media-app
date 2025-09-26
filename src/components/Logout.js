import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <h2 className="logo">SocialApp</h2>
      <ul className="nav-links">
        <li>Home</li>
        <li>Profile</li>
        <li>Messages</li>
        {user && <li onClick={logout}>Logout ({user.name})</li>}
      </ul>
    </nav>
  );
};

export default Navbar;
