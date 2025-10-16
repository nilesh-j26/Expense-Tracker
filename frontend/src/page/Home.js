import React from "react";
import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1 className="home-title">Track Your Expenses Easily</h1>
        <p className="home-subtitle">
          Take control of your finances with our simple and effective expense
          tracker.
        </p>
        <Link to="/tracker" className="home-btn">
          Get Started
        </Link>
      </div>
    </div>
  );
}

export default Home;
