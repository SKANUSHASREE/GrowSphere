import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import VoicePage from "../pages/VoicePage";
import LanguagePage from "../pages/LanguagePage";


export default function AppRouter() {

  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/voice" element={<VoicePage />} />

      <Route path="/language" element={<LanguagePage />} />

    </Routes>
  );
}