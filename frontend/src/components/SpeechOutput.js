import React from "react";

const SpeechOutput = ({ text, language }) => {

  const speakAnswer = () => {

    const utterance = new SpeechSynthesisUtterance(text);

    if (language) {
      utterance.lang = language;
    }

    speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    speechSynthesis.cancel();
  };

  return (
    <div>

      <button onClick={speakAnswer} className="btn">
        🔊 Speak Answer
      </button>

      <button onClick={stopSpeaking} className="btn">
        ⏹ Stop
      </button>

    </div>
  );
};

export default SpeechOutput;