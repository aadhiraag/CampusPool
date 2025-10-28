import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Guest";

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  return (
    <div className="home-container">
      <h1 className="home-title">CampusPool</h1>
      <p className="home-subtitle">Collaborate • Share • Learn</p>

      <div className="card-container">
        <div className="card" onClick={() => navigate("/upload")}>📄 Upload Notes</div>
        <div className="card" onClick={() => navigate("/notes")}>📚 View Notes</div>
        <div className="card" onClick={() => navigate("/share-resources")}>🔗 Share Resources</div>
        <div className="card" onClick={() => navigate("/request-notes")}>❓ Request Notes</div>
        <div className="card" onClick={() => navigate("/profile")}>👤 My Profile</div>
      </div>

      <div style={{ marginTop: 20 }}>
        <strong style={{ color: "#ffd070" }}>Hello, {userName}</strong>
      </div>

      <button className="logout-btn" onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default HomePage;
