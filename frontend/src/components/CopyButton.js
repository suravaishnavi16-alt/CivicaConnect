// // src/components/CopyButton.js
// import React from "react";
// import { FaCopy } from "react-icons/fa";

// function CopyButton({ text }) {
//   const handleCopy = () => {
//     navigator.clipboard.writeText(text);
//     alert("Copied to clipboard! 📋");
//   };

//   return (
//     <button
//       onClick={handleCopy}
//       style={{
//         marginTop: "10px",
//         padding: "8px 16px",
//         borderRadius: "8px",
//         border: "none",
//         cursor: "pointer",
//         backgroundColor: "#16a34a",
//         color: "white",
//         fontWeight: "bold",
//         display: "flex",
//         alignItems: "center",
//         gap: "6px"
//       }}
//     >
//       <FaCopy /> Copy
//     </button>
//   );
// }

// export default CopyButton;
import React from "react";

function CopyButton({ text }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    alert("✅ Copied to clipboard!");
  };

  return (
    <button 
      onClick={handleCopy}
      style={{
        padding: "8px 16px",
        marginTop: "10px",
        borderRadius: "8px",
        border: "none",
        backgroundColor: "var(--primary-color)",
        color: "#fff",
        cursor: "pointer",
        fontWeight: "bold"
      }}
    >
      📋 Copy Answer
    </button>
  );
}

export default CopyButton;