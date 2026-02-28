import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "Login.js";
import Register from "Register.js";
import Home from "Home.js";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" Element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;