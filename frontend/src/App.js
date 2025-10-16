import React from "react";
import { Routes, Route } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import Home from "./page/Home";
import About from "./page/About";
import Login from "./page/Login";
import ExpenseTracker from "./page/ExpenseTracker";
import "./styles.css";

function App() {
  return (
    <>
      <NavigationBar />
      <div className="App" style={{ padding: "2rem" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/tracker" element={<ExpenseTracker />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
