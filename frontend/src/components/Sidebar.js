// // // src/components/Sidebar.js
// // import React from "react";
// // import { FaHome, FaCog, FaInfoCircle } from "react-icons/fa";

// // function Sidebar({ setPage }) {
// //   return (
// //     <div style={{
// //       width: "220px",
// //       minHeight: "100vh",
// //       backgroundColor: "#003366",
// //       color: "white",
// //       display: "flex",
// //       flexDirection: "column",
// //       padding: "20px",
// //       fontFamily: "Arial, sans-serif"
// //     }}>
// //       <h2 style={{ marginBottom: "30px" }}>🌐 Govt Assistant</h2>
// //       <div style={{ cursor: "pointer", marginBottom: "20px" }} onClick={() => setPage("home")}>
// //         <FaHome /> Home
// //       </div>
// //       <div style={{ cursor: "pointer", marginBottom: "20px" }} onClick={() => setPage("settings")}>
// //         <FaCog /> Settings
// //       </div>
// //       <div style={{ cursor: "pointer", marginBottom: "20px" }} onClick={() => setPage("about")}>
// //         <FaInfoCircle /> About
// //       </div>
// //     </div>
// //   );
// // }

// // export default Sidebar;
// import React from "react";
// import { FaHome, FaInfoCircle, FaMoon, FaSun } from "react-icons/fa";

// function Sidebar({ theme, toggleTheme }) {
//   return (
//     <aside style={{
//       width: "220px",
//       minHeight: "100vh",
//       backgroundColor: "var(--card-color)",
//       padding: "20px",
//       display: "flex",
//       flexDirection: "column",
//       gap: "20px",
//       boxShadow: "2px 0 5px rgba(0,0,0,0.1)"
//     }}>
//       <h2 style={{ textAlign: "center" }}>Gov Assistant 🌐</h2>
//       <button style={buttonStyle}><FaHome /> Home</button>
//       <button style={buttonStyle}><FaInfoCircle /> About</button>
//       <button style={buttonStyle} onClick={toggleTheme}>
//         {theme === "light" ? <FaMoon /> : <FaSun />} Theme
//       </button>
//     </aside>
//   );
// }

// const buttonStyle = {
//   display: "flex",
//   alignItems: "center",
//   gap: "8px",
//   padding: "10px",
//   borderRadius: "8px",
//   border: "none",
//   cursor: "pointer",
//   backgroundColor: "var(--primary-color)",
//   color: "#fff",
//   fontWeight: "bold"
// };

// // export default Sidebar;
// import React from "react";
// import { FaHome, FaInfoCircle, FaCog } from "react-icons/fa";
// import { NavLink } from "react-router-dom";
// import { motion } from "framer-motion";

// function Sidebar() {
//   const links = [
//     { name: "Home", icon: <FaHome />, path: "/" },
//     { name: "About", icon: <FaInfoCircle />, path: "/about" },
//     { name: "Settings", icon: <FaCog />, path: "/settings" },
//   ];

//   return (
//     <aside style={{
//       width: "220px",
//       minHeight: "100vh",
//       backgroundColor: "var(--card-color)",
//       padding: "20px",
//       display: "flex",
//       flexDirection: "column",
//       gap: "20px",
//       boxShadow: "2px 0 5px rgba(0,0,0,0.1)"
//     }}>
//       <h2 style={{ textAlign: "center" }}>Gov Assistant 🌐</h2>
//       {links.map(link => (
//         <NavLink
//           key={link.name}
//           to={link.path}
//           style={{ textDecoration: "none" }}
//         >
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: "8px",
//               padding: "12px",
//               borderRadius: "10px",
//               border: "none",
//               cursor: "pointer",
//               backgroundColor: "var(--primary-color)",
//               color: "#fff",
//               fontWeight: "bold",
//               width: "100%"
//             }}
//           >
//             {link.icon} {link.name}
//           </motion.button>
//         </NavLink>
//       ))}
//     </aside>
//   );
// }
// export default Sidebar;




// // src/components/Sidebar.js
// import React from "react";
// import { FaHome, FaCog, FaInfoCircle } from "react-icons/fa";

// function Sidebar({ setPage }) {
//   return (
//     <div style={{
//       width: "220px",
//       minHeight: "100vh",
//       backgroundColor: "#003366",
//       color: "white",
//       display: "flex",
//       flexDirection: "column",
//       padding: "20px",
//       fontFamily: "Arial, sans-serif"
//     }}>
//       <h2 style={{ marginBottom: "30px" }}>🌐 Govt Assistant</h2>
//       <div style={{ cursor: "pointer", marginBottom: "20px" }} onClick={() => setPage("home")}>
//         <FaHome /> Home
//       </div>
//       <div style={{ cursor: "pointer", marginBottom: "20px" }} onClick={() => setPage("settings")}>
//         <FaCog /> Settings
//       </div>
//       <div style={{ cursor: "pointer", marginBottom: "20px" }} onClick={() => setPage("about")}>
//         <FaInfoCircle /> About
//       </div>
//     </div>
//   );
// }

// export default Sidebar;




import React from "react";
import { FaHome, FaInfoCircle, FaCog } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

function Sidebar() {
  const links = [
    { name: "Home", icon: <FaHome />, path: "/" },
    { name: "About", icon: <FaInfoCircle />, path: "/about" },
    { name: "Settings", icon: <FaCog />, path: "/settings" },
  ];

  return (
    <aside style={{
      width: "220px",
      minHeight: "100vh",
      backgroundColor: "var(--card-color)",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      boxShadow: "2px 0 5px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ textAlign: "center" }}>Gov Assistant 🌐</h2>
      {links.map(link => (
        <NavLink
          key={link.name}
          to={link.path}
          style={{ textDecoration: "none" }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              backgroundColor: "var(--primary-color)",
              color: "#1b0e0e",/*white*/
              fontWeight: "bold",
              width: "100%"
            }}
          >
            {link.icon} {link.name}
          </motion.button>
        </NavLink>
      ))}
    </aside>
  );
}

export default Sidebar;