import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import IdeaForm from "./components/IdeaForm";
import IdeaList from "./components/IdeaList";
import "./App.css";

export default function App() {
  const [ideas, setIdeas] = useState([]);

  const handleIdeaSubmit = (newIdea) => {
    setIdeas((prevIdeas) => [...prevIdeas, newIdea]);
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/submit"
              element={<IdeaForm onSubmit={handleIdeaSubmit} />}
            />
            <Route path="/ideas" element={<IdeaList ideas={ideas} />} />
            <Route path="/about" element={<AboutUs />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}
