import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function LanguagePage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-zinc-950 text-white px-6 py-20">

        <div className="max-w-5xl mx-auto text-center">

          <h1 className="text-5xl font-bold">
            🌍 Multilingual Support
          </h1>

          <p className="mt-6 text-zinc-400 text-lg">
            Choose your preferred language to interact with GrowSphere AI.
          </p>

          <div className="mt-16 bg-zinc-900 border border-zinc-800 rounded-3xl p-10">

            <select className="w-full rounded-xl bg-zinc-800 p-4 text-lg">

              <option>English 🇬🇧</option>

              <option>Tamil 🇮🇳</option>

              <option>Hindi 🇮🇳</option>

              <option>Telugu 🇮🇳</option>

            </select>

            <div className="mt-10 rounded-xl bg-zinc-800 p-6">

              <h2 className="text-2xl font-semibold">
                Sample Translation
              </h2>

              <p className="mt-6 text-zinc-400">
                Hello 👋
              </p>

              <p className="mt-6 text-3xl font-bold text-cyan-400">
                வணக்கம்
              </p>

            </div>

          </div>

        </div>

      </main>

      <Footer />
    </>
  );
}