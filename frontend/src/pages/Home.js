import React from "react";
import QueryBox from "../components/QueryBox";

function Home() {
  return (
    <div className="home-container" style={{
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      minHeight: "80vh",
      padding: "20px"
    }}>
      <QueryBox />
    </div>
  );
}

export default Home;