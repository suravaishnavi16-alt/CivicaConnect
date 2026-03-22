// // // // src/components/Header.js
// // // import React from "react";
// // // import logo from "../public/india_logo.png";

// // // function Header() {
// // //   return (
// // //     <div style={{
// // //       display: "flex",
// // //       alignItems: "center",
// // //       padding: "10px 20px",
// // //       backgroundColor: "#ffd700",
// // //       boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
// // //     }}>
// // //       <img src={logo} alt="India Logo" style={{ height: "50px", marginRight: "20px" }} />
// // //       <h1 style={{ fontSize: "24px", margin: 0 }}>🇮🇳 Cross-Lingual Govt Assistant</h1>
// // //     </div>
// // //   );
// // // }

// // // export default Header;
// // // src/components/Header.js
// // import React from "react";

// // function Header() {
// //   return (
// //     <header style={{
// //       display: "flex",
// //       alignItems: "center",
// //       justifyContent: "space-between",
// //       padding: "10px 20px",
// //       backgroundColor: "#f4f6f8",
// //       borderBottom: "2px solid #ddd"
// //     }}>
// //       <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
// //         <img 
// //           src="/india_logo.png" 
// //           alt="India Logo" 
// //           style={{ width: "40px", height: "40px", borderRadius: "50%" }} 
// //         />
// //         <h2 style={{ margin: 0, color: "#007bff" }}>Gov Assistant 🌐</h2>
// //       </div>

// //       <div>
// //         {/* Placeholder for theme switcher or settings */}
// //         <button style={{
// //           padding: "8px 16px",
// //           borderRadius: "8px",
// //           border: "none",
// //           backgroundColor: "#007bff",
// //           color: "#fff",
// //           cursor: "pointer",
// //           fontWeight: "bold"
// //         }}>
// //           ⚙️ Settings
// //         </button>
// //       </div>
// //     </header>
// //   );
// // }

// // export default Header;
// import React from "react";

// function Header() {
//   return (
//     <header style={{
//       display: "flex",
//       alignItems: "center",
//       padding: "10px 20px",
//       backgroundColor: "var(--card-color)",
//       borderBottom: "2px solid #ddd"
//     }}>
//       <img 
//         src="/india_logo.png" 
//         alt="India Logo" 
//         style={{ width: "40px", height: "40px", marginRight: "10px", borderRadius: "50%" }}
//       />
//       <h1 style={{ margin: 0, color: "var(--primary-color)" }}>🌐 Cross-Lingual Gov Assistant</h1>
//     </header>
//   );
// }

// // export default Header;
// import React from "react";

// function Header({ title }) {
//   return (
//     <header style={{
//       display: "flex",
//       alignItems: "center",
//       padding: "10px 20px",
//       backgroundColor: "var(--card-color)",
//       borderBottom: "2px solid #ddd"
//     }}>
//       <img 
//         src="/india_logo.png" 
//         alt="India Logo" 
//         style={{ width: "40px", height: "40px", marginRight: "10px", borderRadius: "50%" }}
//       />
//       <h1 style={{ margin: 0, color: "var(--primary-color)" }}>{title}</h1>
//     </header>
//   );
// }

// export default Header;


import React from "react";

function Header({ title }) {
  return (
    <header style={{
      display: "flex",
      alignItems: "center",
      padding: "10px 20px",
      backgroundColor: "var(--card-color)",
      borderBottom: "2px solid #ddd"
    }}>
      <img 
        src="/india_logo.png" 
        alt="India Logo" 
        style={{ width: "40px", height: "40px", marginRight: "10px", borderRadius: "50%" }}
      />
      <h1 style={{ margin: 0, color: "var(--primary-color)" }}>{title}</h1>
    </header>
  );
}

export default Header;