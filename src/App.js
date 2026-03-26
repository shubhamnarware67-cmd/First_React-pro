import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { NameProvider } from "./NameContext";
import Home from "./Home";
import About from "./About";

function App() {
  return (
    <NameProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
    </NameProvider>
  );
}

export default App;
