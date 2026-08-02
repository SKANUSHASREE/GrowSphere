import { Link, useLocation } from "react-router-dom";
import { Mic } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Navbar() {

  const location = useLocation();

  const { t } = useTranslation();

  const navLinks = [
    { name: t("home"), path: "/" },
    { name: t("voice"), path: "/voice" },
    { name: t("language"), path: "/language" },
    { name: t("about"), path: "/about" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 text-2xl font-bold"
        >
          <div className="rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 p-2">
            <Mic className="text-white" size={22} />
          </div>

          <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            GrowSphere AI
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden gap-8 md:flex">

          {navLinks.map((item) => (

            <Link
              key={item.path}
              to={item.path}
              className={`transition hover:text-cyan-400 ${
                location.pathname === item.path
                  ? "text-cyan-400 font-semibold"
                  : "text-zinc-300"
              }`}
            >
              {item.name}
            </Link>

          ))}

        </nav>

        {/* Button */}
        <Link
          to="/voice"
          className="rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 font-semibold transition hover:scale-105"
        >
          {t("start")}
        </Link>

      </div>
    </header>
  );
}