import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function VoicePage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-zinc-950 text-white px-6 py-20">

        <div className="max-w-5xl mx-auto text-center">

          <h1 className="text-5xl font-bold">
            🎤 Voice Assistant
          </h1>

          <p className="mt-6 text-zinc-400 text-lg">
            Speak naturally and let GrowSphere AI understand your business idea.
          </p>

          <div className="mt-16 rounded-3xl border border-zinc-800 bg-zinc-900 p-10">

            <div className="text-7xl">
              🎤
            </div>

            <h2 className="mt-6 text-2xl font-semibold">
              Tap the Microphone
            </h2>

            <p className="mt-4 text-zinc-400">
              Voice transcript from backend will appear here.
            </p>

            <button className="mt-8 rounded-full bg-cyan-500 px-8 py-4 font-semibold hover:bg-cyan-400">
              Start Speaking
            </button>

          </div>

          <div className="mt-10 rounded-2xl bg-zinc-900 p-6 border border-zinc-800 text-left">

            <h3 className="text-xl font-semibold">
              Transcript
            </h3>

            <p className="mt-4 text-zinc-400">
              Your spoken text will be displayed here...
            </p>

          </div>

        </div>

      </main>

      <Footer />
    </>
  );
}