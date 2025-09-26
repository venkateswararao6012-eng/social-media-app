import React from 'react';
import Navbar from '../components/Navbar';
import Feed from '../components/Feed';
import Sidebar from '../components/Sidebar';
import './Home.css';

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="home-layout">
        <Feed />
        <Sidebar />
      </div>
    </>
  );
};

export default Home;
