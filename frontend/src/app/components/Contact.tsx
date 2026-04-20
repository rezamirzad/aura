import { TranslationContent } from "../translations";

export default function Contact({ t }: { t: TranslationContent }) {
  return (
    <section
      id="contact"
      className="px-6 py-32 bg-white border-t border-zinc-100"
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between gap-16">
        <div className="md:w-2/3">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 italic">
            {t.contact.title}
          </h2>
          <a
            href={`mailto:${t.contact.email}`}
            className="text-2xl md:text-3xl text-zinc-400 hover:text-black transition-colors border-b-2 border-zinc-100 pb-2"
          >
            {t.contact.email}
          </a>
          <div className="mt-12">
            <button className="bg-black text-white px-10 py-5 rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform">
              {t.contact.cta}
            </button>
          </div>
        </div>
        <div className="md:w-1/3 flex flex-col justify-end space-y-8">
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">
              Global Labs
            </p>
            <p className="text-sm font-medium">{t.contact.office}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">
              Status
            </p>
            <p className="text-sm font-bold text-green-600 tracking-tighter uppercase">
              {t.contact.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
