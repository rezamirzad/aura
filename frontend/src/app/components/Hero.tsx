import { TranslationContent } from "../translations";

export default function Hero({ t }: { t: TranslationContent }) {
  return (
    <section className="px-6 pt-48 pb-32 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
      <div className="md:w-3/5">
        <h1 className="text-black text-6xl md:text-8xl font-medium tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {t.hero.title}
        </h1>
        <p className="max-w-xl text-xl leading-relaxed text-zinc-600 mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          {t.hero.subtitle}
        </p>
        <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          <button className="px-8 py-4 bg-black text-white rounded-full text-sm font-bold hover:bg-zinc-800 transition-colors uppercase tracking-widest">
            {t.nav.products}
          </button>
          <button className="px-8 py-4 border border-zinc-200 text-black rounded-full text-sm font-bold hover:bg-zinc-50 transition-colors uppercase tracking-widest">
            {t.nav.contact}
          </button>
        </div>
      </div>
      <div className="md:w-2/5 aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in duration-1000">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
          alt="Hardware Hero"
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-110 hover:scale-100"
        />
      </div>
    </section>
  );
}
