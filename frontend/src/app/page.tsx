"use client";

import React, { useState } from "react";
import { translations, Language } from "./translations";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Products from "./components/Products";
import Sectors from "./components/Sectors";
import Services from "./components/Services";
import Process from "./components/Process";
import Logistics from "./components/Logistics";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import About from "./components/About";
import Footer from "./components/Footer";

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-black selection:text-white">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main className="overflow-hidden">
        <Hero t={t} />
        <Stats t={t} />
        <Products t={t} />
        <Sectors t={t} />
        <Services t={t} />
        <Process t={t} />
        <Logistics t={t} />
        <FAQ t={t} />
        <Contact t={t} />
        <About t={t} /> {/* Ensure About is here if you want it displayed */}
      </main>
      <Footer t={t} />
    </div>
  );
}
