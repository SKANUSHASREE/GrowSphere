export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-10 text-center">
        <h2 className="text-2xl font-bold text-cyan-400">
          GrowSphere AI
        </h2>

        <p className="mt-2 text-zinc-400">
          AI Business Assistant with Voice & Multilingual Support
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <button className="rounded-full border border-zinc-700 px-4 py-2">
            GitHub
          </button>

          <button className="rounded-full border border-zinc-700 px-4 py-2">
            Email
          </button>
        </div>
      </div>
    </footer>
  );
}