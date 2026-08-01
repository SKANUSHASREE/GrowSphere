import { Globe } from "lucide-react";

export default function LanguageSelector() {
  const languages = [
    "English",
    "தமிழ்",
    "हिन्दी",
    "తెలుగు",
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">

      <div className="mb-8 text-center">

        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-500/10 px-4 py-2 text-violet-300">
          <Globe size={18} />
          Multilingual Support
        </div>

        <h2 className="text-4xl font-bold">
          Choose Your Language
        </h2>

        <p className="mt-3 text-zinc-400">
          Talk naturally in the language you're most comfortable with.
        </p>

      </div>

      <div className="flex flex-wrap justify-center gap-5">

        {languages.map((language) => (

          <button
            key={language}
            className="rounded-2xl border border-zinc-700 bg-zinc-900 px-8 py-4 text-lg transition duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-600"
          >
            {language}
          </button>

        ))}

      </div>

    </section>
  );
}