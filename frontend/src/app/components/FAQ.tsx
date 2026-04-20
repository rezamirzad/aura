import { TranslationContent, FAQItem } from "../translations";

export default function FAQ({ t }: { t: TranslationContent }) {
  return (
    <section id="faq" className="px-6 py-24 max-w-5xl mx-auto">
      <h2 className="text-[10px] uppercase tracking-[0.3em] mb-16 text-zinc-400 font-bold italic">
        {t.faq.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        {t.faq.items.map((item: FAQItem, i: number) => (
          <div key={i} className="group">
            <h3 className="text-sm font-bold mb-4 uppercase tracking-tight border-b border-zinc-100 pb-2 group-hover:border-black transition-all">
              {item.q}
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed font-medium">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
