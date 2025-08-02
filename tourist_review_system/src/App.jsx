// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import AttractionDetail from "./components/AttractionDetail";
import AddReviewPage from "./components/AddReview";
import UserProfile from "./components/UserProfile";
import NotFound from "./components/NotFound"; // Optional - create if needed
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/attraction/:id" element={<AttractionDetail />} />
        <Route path="/add-review/:id" element={<AddReviewPage />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="*" element={<NotFound />} /> {/* fallback for 404 */}
      </Routes>
    </Router>
  );
};

export default App;
