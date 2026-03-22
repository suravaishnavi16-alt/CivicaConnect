import React from "react";
import Header from "../components/Header";

function About() {
  return (
    <div style={{ flex: 1, padding: "20px" }}>
      <Header title=" About us" />
      <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
        This website is a <strong>cross-lingual government service assistant</strong> 🌐. 
        You can ask questions in Tamil, Hindi, Telugu, or English, and receive structured information 
        about government policies and services. 🏛️
        <br/><br/>
        Features:
        <ul>
          <li>💬 Ask government service questions in multiple languages</li>
          <li>📋 Copy answers to clipboard</li>
          <li>🌙 Dark and ☀️ Light theme toggle in Settings</li>
          <li>🚀 Modern UI with animations and classic government style</li>
        </ul>
      </p>
    </div>
  );
}

export default About;