import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import VoicePage from "../pages/VoicePage";
import LanguagePage from "../pages/LanguagePage";
import About from "../pages/About";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/voice" element={<VoicePage />} />
      <Route path="/language" element={<LanguagePage />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}