import { Mic, Languages, Bot, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: <Mic size={34} />,
    title: "Speak",
    description: "Press the microphone and describe your business idea naturally.",
  },
  {
    icon: <Languages size={34} />,
    title: "Choose Language",
    description: "Interact in English, Tamil, Hindi or Telugu.",
  },
  {
    icon: <Bot size={34} />,
    title: "AI Understands",
    description: "Your voice is processed and sent to the AI assistant.",
  },
  {
    icon: <CheckCircle size={34} />,
    title: "Get Response",
    description: "Receive smart business guidance instantly.",
  },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <div className="text-center">

        <h2 className="text-5xl font-bold">
          How It Works
        </h2>

        <p className="mt-4 text-zinc-400">
          Four simple steps to interact with GrowSphere AI.
        </p>

      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

        {steps.map((step, index) => (

          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 text-center transition hover:-translate-y-2 hover:border-violet-500"
          >

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-violet-600">
              {step.icon}
            </div>

            <h3 className="mb-3 text-2xl font-semibold">
              {step.title}
            </h3>

            <p className="text-zinc-400">
              {step.description}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}