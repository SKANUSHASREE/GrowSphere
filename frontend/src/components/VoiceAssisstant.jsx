import { Mic, Bot, Volume2 } from "lucide-react";
import { motion } from "framer-motion";

export default function VoiceAssistant() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">

      <div className="grid gap-10 lg:grid-cols-2">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-zinc-800 bg-zinc-900 p-10"
        >

          <h2 className="mb-8 text-4xl font-bold">
            Voice Assistant
          </h2>

          <div className="flex justify-center">

            <button className="group relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 transition hover:scale-110">

              <Mic size={46} className="text-white" />

              <span className="absolute inset-0 animate-ping rounded-full bg-violet-400 opacity-20"></span>

            </button>

          </div>

          <p className="mt-8 text-center text-lg text-zinc-400">
            Tap the microphone and start speaking.
          </p>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >

          {/* Transcript */}

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">

            <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">

              <Volume2 className="text-cyan-400" />

              Transcript

            </h3>

            <p className="text-zinc-400">
              "I want to start a bakery in Chennai."
            </p>

          </div>

          {/* AI Response */}

          <div className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 p-6">

            <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">

              <Bot className="text-violet-400" />

              AI Response

            </h3>

            <p className="leading-8 text-zinc-300">

              Great idea! 🎉

              <br /><br />

              Please tell me your approximate investment budget
              so I can prepare a business roadmap.

            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
}