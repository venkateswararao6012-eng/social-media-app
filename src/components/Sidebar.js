import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h3>Trending</h3>
      <ul>
        <li>#ReactJS</li>
        <li>#WebDev</li>
        <li>#JavaScript</li>
      </ul>
    </div>
  );
};

export default Sidebar;
