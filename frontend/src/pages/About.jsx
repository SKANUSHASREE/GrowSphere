import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function About() {

  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-zinc-950 text-white px-6 py-20">

        <div className="max-w-5xl mx-auto">

          <h1 className="text-5xl font-bold text-center">
            About GrowSphere AI
          </h1>


          <p className="mt-8 text-center text-zinc-400 text-lg">
            GrowSphere AI helps entrepreneurs communicate with AI through voice
            and multiple languages to make business planning simple and accessible.
          </p>


          <div className="mt-16 grid md:grid-cols-2 gap-8">


            {/* Voice Support */}

            <div
              onClick={() => navigate("/voice")}
              className="cursor-pointer rounded-3xl bg-zinc-900 border border-zinc-800 p-8 transition hover:scale-105 hover:border-violet-500"
            >

              <h2 className="text-2xl font-semibold">
                🎤 Voice Support
              </h2>

              <p className="mt-4 text-zinc-400">
                Speak naturally instead of typing.
              </p>

            </div>



            {/* Multilingual Support */}

            <div
              onClick={() => navigate("/language")}
              className="cursor-pointer rounded-3xl bg-zinc-900 border border-zinc-800 p-8 transition hover:scale-105 hover:border-violet-500"
            >

              <h2 className="text-2xl font-semibold">
                🌍 Multilingual Support
              </h2>

              <p className="mt-4 text-zinc-400">
                Interact in your preferred language.
              </p>

            </div>


          </div>


        </div>


      </main>


      <Footer />

    </>
  );
}