import React from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

const SpeechInput = ({ setInput }) => {

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  if (!browserSupportsSpeechRecognition) {
    return <span>Browser doesn't support speech recognition.</span>;
  }

  const startListening = () => {
    SpeechRecognition.startListening({
      continuous: true,
      language: "auto"
    });
  };

  const pauseListening = () => {
    SpeechRecognition.stopListening();
  };

  const useTranscript = () => {
    setInput(transcript);
  };

  return (
    <div className="speech-box">

      <button onClick={startListening} className="btn">
        🎤 Start Listening
      </button>

      <button onClick={pauseListening} className="btn">
        ⏸ Pause
      </button>

      <button onClick={useTranscript} className="btn">
        ✔ Use Speech
      </button>

      <button onClick={resetTranscript} className="btn">
        🔄 Reset
      </button>

      <p>Listening: {listening ? "Yes" : "No"}</p>

      <p>{transcript}</p>

    </div>
  );
};

export default SpeechInput;