
// import React, { useState } from "react";
// import { fetchAnswer } from "../api";
// import CopyButton from "./CopyButton";
// import { motion } from "framer-motion";

// function QueryBox() {
//   const [question, setQuestion] = useState("");
//   const [answer, setAnswer] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async () => {
//     if (!question.trim()) return;

//     setLoading(true);
//     const data = await fetchAnswer(question);
//     setAnswer(data);
//     setLoading(false);
//   };

//   return (
//     <motion.div 
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       style={{ flex: 1, padding: "20px" }}
//     >
//       <h2>💬 Ask Your Government Service Question</h2>
//       <p style={{ marginBottom: "10px" }}>Type in Tamil, Hindi, Telugu, or English 👇</p>
//       <textarea
//         rows="4"
//         placeholder="Enter your question here..."
//         value={question}
//         onChange={(e) => setQuestion(e.target.value)}
//         style={{
//           width: "100%",
//           padding: "12px",
//           borderRadius: "8px",
//           border: "1px solid #ccc",
//           fontSize: "16px"
//         }}
//       />
//       <br /><br />
//       <button 
//         onClick={handleSubmit}
//         style={{
//           padding: "12px 24px",
//           borderRadius: "8px",
//           border: "none",
//           backgroundColor: "var(--primary-color)",
//           color: "#0d0e0e",
//           fontSize: "16px",
//           cursor: "pointer"
//         }}
//       >
//         {loading ? "Processing..." : "Get Answer"}
//       </button>

//       {answer && (
//         <div style={{
//           marginTop: "20px",
//           padding: "20px",
//           backgroundColor: "var(--card-color)",
//           borderRadius: "10px",
//           whiteSpace: "pre-line"
//         }}>
//           {answer}
//           <CopyButton text={answer} />
//         </div>
//       )}
//     </motion.div>
//   );
// }

// export default QueryBox;



// import React, { useState } from "react";
// import { fetchAnswer } from "../api";

// import { startSpeechRecognition } from "../speech/speechToText";
// import { speakText } from "../speech/textToSpeech";

// function QueryBox() {

//   const [question, setQuestion] = useState("");
//   const [answer, setAnswer] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async () => {

//     if (!question.trim()) return;

//     setLoading(true);

//     const response = await fetchAnswer(question);

//     setAnswer(response);

//     setLoading(false);

//     detectLanguageAndSpeak(response);
//   };

//   const detectLanguageAndSpeak = (text) => {

//     let lang = "en-US";

//     if (text.includes("Tamil")) lang = "ta-IN";
//     else if (text.includes("Hindi")) lang = "hi-IN";
//     else if (text.includes("Telugu")) lang = "te-IN";

//     speakText(text, lang);
//   };

//   return (
//     <div
//       style={{
//         maxWidth: "700px",
//         margin: "60px auto",
//         fontFamily: "Arial",
//       }}
//     >

//       <h2 style={{ textAlign: "center" }}>
//         🏛️ Ask Government Services Assistant
//       </h2>

//       <p style={{ textAlign: "center", opacity: 0.7 }}>
//         Ask using text or voice in Hindi, Tamil, Telugu, or English
//       </p>

//       <textarea
//         rows="4"
//         value={question}
//         onChange={(e) => setQuestion(e.target.value)}
//         placeholder="Type your question or use microphone..."
//         style={{
//           width: "100%",
//           padding: "12px",
//           borderRadius: "10px",
//           border: "1px solid #ccc",
//         }}
//       />

//       <br />
//       <br />

//       <div style={{ display: "flex", gap: "10px" }}>

//         <button
//           onClick={handleSubmit}
//           style={{
//             padding: "10px 20px",
//             borderRadius: "8px",
//             background: "#1976d2",
//             color: "white",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           {loading ? "Processing..." : "Get Answer"}
//         </button>

//         <button
//           onClick={() => startSpeechRecognition(setQuestion)}
//           style={{
//             padding: "10px 20px",
//             borderRadius: "8px",
//             background: "#ff9800",
//             color: "white",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           🎤 Speak
//         </button>

//         <button
//           onClick={() => speakText(answer)}
//           style={{
//             padding: "10px 20px",
//             borderRadius: "8px",
//             background: "#4caf50",
//             color: "white",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           🔊 Listen
//         </button>

//       </div>

//       <div
//         style={{
//           marginTop: "30px",
//           padding: "20px",
//           backgroundColor: "#f4f6f8",
//           borderRadius: "10px",
//           whiteSpace: "pre-line",
//         }}
//       >
//         {answer}
//       </div>

//     </div>
//   );
// }

// export default QueryBox;










import React, { useState } from "react";
import { fetchAnswer } from "../api";

import { speakText, stopSpeech } from "../speech/textToSpeech";
import "./QueryBox.css";

function QueryBox() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [language, setLanguage] = useState("en-US");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    // Determine whether this was triggered via MouseClick (Event) or Speech-To-Text (String)
    const textToSubmit = typeof question === "string" ? question : "";
    if (!textToSubmit.trim()) return;

    // ensure frontend input visually reflects what was submitted
    setQuestion(textToSubmit);
    setLoading(true);

    const response = await fetchAnswer(textToSubmit);

    // Check if the response matches what we expect
    const textAnswer = response.answer || "No answer generated.";

    // Extracted global `lang_code` directly from python LangDetect
    const detectedLangCode = response.lang_code || "en-US";

    setAnswer(textAnswer);
    setLanguage(detectedLangCode);
    setLoading(false);

    speakText(textAnswer, detectedLangCode);
  };

  return (
    <div className="query-container glass-panel">
      <div className="query-header">
        <h2>🏛️ Civica Connect</h2>
        <p>Ask questions about government services  in your preferred language</p>
      </div>

      <div className="query-input-wrapper">
        <textarea
          className="query-input"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Type your question here to ask the assistant..."
        />
      </div>

      <div className="query-actions">
        <button
          onClick={handleSubmit}
          className="action-btn btn-primary"
          disabled={loading}
        >
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="spinner"></span> Processing...
            </span>
          ) : (
            "✨ Get Answer"
          )}
        </button>



        {answer && (
          <>
            <button
              onClick={() => speakText(answer, language)}
              className="action-btn btn-success"
            >
              🔊 Read Answer
            </button>
            <button
              onClick={stopSpeech}
              className="action-btn btn-danger"
            >
              🔇 Stop Audio
            </button>
          </>
        )}
      </div>

      {answer && (
        <div className="query-answer glass-panel">
          <h3>Generated Answer</h3>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default QueryBox;