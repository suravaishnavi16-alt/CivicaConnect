
//  // src/App.js
//   import React from "react";
//   // import Header from "./components/Header";
//   import QueryBox from "./components/QueryBox";

//   function App() {
//     return (
//       <div className="App">
//         {/* <Header /> */}
//         <QueryBox />
//       </div>
//     );
//   }
//  export default App;



//  import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
//  import Sidebar from "./components/Sidebar";
//  import Home from "./pages/Home";
//  import About from "./pages/About";
//  import Settings from "./pages/Settings";
//  import "./themes/theme.css";
//  function App() {
//  const [theme, setTheme] = useState("light");

//    const toggleTheme = () => {
//     const newTheme = theme === "light" ? "dark" : "light";
//      setTheme(newTheme);
//    };

//    useEffect(() => {
//      document.documentElement.setAttribute("data-theme", theme);
//    }, [theme]);

//   return (
//     <Router>
//        <div style={{ display: "flex" }}>
//         <Sidebar />
//          <div style={{ flex: 1 }}>
//            <Routes>
//              <Route path="/" element={<Home />} />
//              <Route path="/about" element={<About />} />
//              <Route path="/settings" element={<Settings theme={theme} toggleTheme={toggleTheme} />} />
//            </Routes>
//          </div>
//        </div>
//      </Router>
//    );
//  }
//  export default App;



import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import About from "./pages/About";
import Settings from "./pages/Settings";
import "./themes/theme.css";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <Router>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/settings" element={<Settings theme={theme} toggleTheme={toggleTheme} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;