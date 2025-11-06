import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Posts from "./components/Posts";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ThemeToggler from "./components/ThemeToggler";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      {/* Add margin to push content below navbar */}
      <div style={{ marginTop: "80px", padding: "20px" }}>
        <ThemeToggler />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
