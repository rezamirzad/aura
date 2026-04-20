"use client";

import React, { useState } from "react";
import { Language, TranslationContent } from "../translations";
import { Menu, X } from "lucide-react"; // Ensure lucide-react is installed

export default function Navbar({
  lang,
  setLang,
  t,
}: {
  lang: Language;
  setLang: (l: Language) => void;
  t: TranslationContent;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100 px-6 py-4">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <div className="text-black font-bold tracking-tighter text-xl uppercase italic">
          Aura Systems
        </div>

        <div className="flex items-center gap-8">
          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-6 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
            <a href="#products" className="hover:text-black transition-colors">
              {t.nav.products}
            </a>
            <a href="#sectors" className="hover:text-black transition-colors">
              {t.nav.sectors}
            </a>
            <a href="#services" className="hover:text-black transition-colors">
              {t.nav.services}
            </a>
            <a href="#contact" className="hover:text-black transition-colors">
              {t.nav.contact}
            </a>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex gap-2 border-l border-zinc-200 pl-6">
              {(["en", "fr"] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-[10px] font-bold uppercase ${
                    lang === l
                      ? "text-black"
                      : "text-zinc-400 hover:text-zinc-600"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              className="md:hidden text-zinc-500 hover:text-black transition-colors"
              onClick={toggleMenu}
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-zinc-100 px-6 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2">
          <a
            href="#products"
            className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-black transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            {t.nav.products}
          </a>
          <a
            href="#sectors"
            className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-black transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            {t.nav.sectors}
          </a>
          <a
            href="#services"
            className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-black transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            {t.nav.services}
          </a>
          <a
            href="#contact"
            className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-black transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            {t.nav.contact}
          </a>
        </div>
      )}
    </nav>
  );
}
