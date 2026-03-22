import React from "react";
import Header from "../components/Header";

function Settings({ theme, toggleTheme }) {
  return (
    <div style={{ flex: 1, padding: "20px" }}>
      <Header title=" Settings" />
      <h2>Choose Theme</h2>
      <button 
        onClick={toggleTheme} 
        style={{
          padding: "12px 24px",
          borderRadius: "10px",
          border: "none",
          backgroundColor: "var(--primary-color)",
          color: "#0b0a0a",/*white*/
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        {theme === "light" ? "🌙 Switch to Dark" : "☀️ Switch to Light"}
      </button>
    </div>
  );
}

export default Settings;