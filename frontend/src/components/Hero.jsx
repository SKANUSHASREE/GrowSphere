import { Mic, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {

  return (

    <section className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">

          <Sparkles size={16} />

          AI Powered Voice Business Assistant

        </div>


        <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">

          Build Your Business

          <span className="block bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 bg-clip-text text-transparent">

            Using Your Voice

          </span>

        </h1>


        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400">

          Speak naturally in your preferred language.
          GrowSphere AI listens, understands and helps entrepreneurs
          transform ideas into actionable business plans.

        </p>


        <div className="mt-10 flex flex-wrap justify-center gap-4">


          <button className="flex items-center gap-3 rounded-full bg-violet-600 px-7 py-4 text-lg font-semibold transition hover:scale-105 hover:bg-violet-500">

            <Mic size={22} />

            Start Speaking

          </button>


          <button className="rounded-full border border-zinc-700 px-7 py-4 text-lg transition hover:bg-zinc-900">

            Learn More

          </button>


        </div>


      </motion.div>

    </section>

  );
}