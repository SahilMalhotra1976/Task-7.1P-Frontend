import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import Signup from "./components/Signup/Signup";

import "./App.css";

function App() {
  const [userName, setUserName] = useState(""); // stores logged-in user's name

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home name={userName} />} />
        <Route path="/login" element={<Login setUserName={setUserName} />} />
        <Route path="/signup" element={<Signup setUserName={setUserName} />} />
      </Routes>
    </Router>
  );
}

export default App;
