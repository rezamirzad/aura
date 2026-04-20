import { TranslationContent } from "../translations";

export default function About({ t }: { t: TranslationContent }) {
  return (
    <section
      id="about"
      className="px-6 py-32 bg-zinc-50 border-t border-zinc-100"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
        <div>
          <h2 className="text-[10px] uppercase tracking-[0.3em] mb-8 text-zinc-400 font-bold">
            {t.about.title}
          </h2>
          <p className="text-2xl text-black leading-snug mb-6 font-medium italic">
            "{t.about.text}"
          </p>
          <p className="text-zinc-600 text-lg leading-relaxed">
            {t.about.mission}
          </p>
        </div>
        <div className="flex flex-col justify-end">
          <h2 className="text-[10px] uppercase tracking-[0.3em] mb-8 text-zinc-400 font-bold">
            {t.contact.title}
          </h2>
          <a
            href="mailto:partners@aurasystems.com"
            className="text-4xl text-black hover:text-zinc-600 transition-colors mb-6 underline decoration-zinc-300 underline-offset-8"
          >
            {t.contact.cta} →
          </a>
          <div className="space-y-2 text-[10px] uppercase tracking-widest font-mono">
            <p className="text-zinc-400">{t.contact.office}</p>
            <p className="text-black font-bold">{t.contact.availability}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
