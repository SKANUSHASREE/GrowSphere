import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


export default function LanguagePage() {
  

  const [language,setLanguage] = useState("English");
  const { t , i18n} = useTranslation();

  function handleLanguageChange(e) {
  const selected = e.target.value;

  setLanguage(selected);

  const map = {
    English: "en",
    Tamil: "ta",
    Hindi: "hi",
    Telugu: "te",
  };

  const code = map[selected] || "en";

  localStorage.setItem("language", code);

  i18n.changeLanguage(code);
}



  return (

    <>

    <Navbar />


    <main className="min-h-screen bg-zinc-950 text-white px-6 py-20">


      <div className="max-w-5xl mx-auto text-center">


        <h1 className="text-5xl font-bold">

          🌍 🌍 {t("multilingual")}

        </h1>



        <p className="mt-6 text-zinc-400 text-lg">

          {t("chooseLanguage")}

        </p>




        <div className="mt-16 rounded-3xl bg-zinc-900 border border-zinc-800 p-10">


          <select

            value={language}

            onChange={handleLanguageChange}

            className="w-full rounded-xl bg-zinc-800 p-4 text-lg"

          >


            <option value="English">
              English 🇬🇧
            </option>


            <option value="Tamil">
              தமிழ் 🇮🇳
            </option>


            <option value="Hindi">
              हिन्दी 🇮🇳
            </option>


            <option value="Telugu">
              తెలుగు 🇮🇳
            </option>


          </select>




          <div className="mt-10 rounded-xl bg-zinc-800 p-6">


            <h2 className="text-2xl font-semibold">

              {t("selectedLanguage")}

            </h2>



            <p className="mt-6 text-3xl text-cyan-400 font-bold">

              {language}

            </p>



          </div>


        </div>


      </div>


    </main>


    <Footer />

    </>

  );
}