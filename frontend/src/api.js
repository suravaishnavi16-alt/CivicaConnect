// import axios from "axios";

// const BASE_URL = "http://127.0.0.1:8000/api";

// export async function fetchAnswer(query) {
//   try {
//     const response = await axios.post(`${BASE_URL}/query/`, { question: query });
//     console.log("🔥 BACKEND RESPONSE:", response.data);
//     return response.data.answer; 
//   } catch (err) {
//     console.error("API ERROR:", err);
//     return "Error fetching answer";
//   }
// }
import axios from "axios";

const BASE_URL = process.env.REACT_APP_BACKEND_URL || "http://127.0.0.1:8000/api";

export async function fetchAnswer(query) {
  try {
    const response = await axios.post(`${BASE_URL}/query/`, {
      question: query,
    });

    return response.data; // Returning { answer, language }
  } catch (err) {
    console.error("API ERROR:", err);
    return { answer: "Error fetching answer", language: "English" };
  }
}