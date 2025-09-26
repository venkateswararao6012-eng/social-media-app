import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

const Navbar = ({user,logout}) => {
  return (
    <nav className="navbar">
      <h2 className="logo">SocialApp</h2>
      <ul className="nav-links">
  <li><Link to="/">Home</Link></li>
  <li><Link to="/profile">Profile</Link></li>
  <li>Messages</li>
  {user && <li onClick={logout}>Logout ({user.name})</li>}
 
</ul>
    </nav>
  );
};

export default Navbar;
