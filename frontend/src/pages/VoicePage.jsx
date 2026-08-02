import { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ChatWindow from "../components/ChatWindow";

const questions = [
  "👋 Hello! What type of business would you like to start?",
  "Great! In which city or village do you want to start this business?",
  "Who will be your primary customers?",
  "What is your estimated budget for this business?",
  "Do you have any previous business experience?",
  "What is your main goal for starting this business?",
  "Thank you! I have collected all the information. Your business plan is ready to be generated."
];

export default function VoicePage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: questions[0],
    },
  ]);

  const [loading, setLoading] = useState(false);

  const questionIndex = useRef(1);

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const recognition = SpeechRecognition
    ? new SpeechRecognition()
    : null;

  if (recognition) {
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;

      setMessages((prev) => [
        ...prev,
        {
          role: "user",
          content: text,
        },
      ]);

      setLoading(true);

      setTimeout(() => {
        const reply =
          questions[questionIndex.current] ||
          "Thank you for your responses.";

        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: reply,
          },
        ]);

        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();

          const speech = new SpeechSynthesisUtterance(reply);
          speech.lang = "en-IN";
          speech.rate = 1;
          speech.pitch = 1;

          window.speechSynthesis.speak(speech);
        }

        if (questionIndex.current < questions.length - 1) {
          questionIndex.current++;
        }

        setLoading(false);
      }, 1000);
    };
  }

  const startListening = () => {
    if (!recognition) {
      alert("Speech Recognition is not supported in this browser.");
      return;
    }

    recognition.start();
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-zinc-950 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">

          <h1 className="text-5xl font-bold text-center">
            🎤 GrowSphere Voice Assistant
          </h1>

          <p className="mt-5 text-center text-zinc-400">
            Speak naturally. GrowSphere AI will guide you step by step.
          </p>

          <div className="flex justify-center mt-10">

            <button
              onClick={startListening}
              className="rounded-full bg-cyan-500 px-10 py-5 text-lg font-bold hover:bg-cyan-400 transition"
            >
              🎤 Start Speaking
            </button>

          </div>

          <ChatWindow
            messages={messages}
            loading={loading}
          />

        </div>
      </main>

      <Footer />
    </>
  );
}