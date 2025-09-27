import React from 'react';
import { Link } from 'react-router-dom';


const LandingPage = () => {
  return (
    <div className="landing">
      <h2>Welcome to Houseplants Shop</h2>
      <p>Your one-stop shop for beautiful indoor plants.</p>
      <Link to="/products">
        <button>Get Started</button>
      </Link>
    </div>
  );
};

export default LandingPage;
