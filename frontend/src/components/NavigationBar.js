import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

function NavigationBar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="nav-title">Expense Tracker</span>
      </div>

      <div className="nav-right">
        <ul className="nav-menu">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
          <li>
            <Link to="/tracker">Tracker</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default NavigationBar;
