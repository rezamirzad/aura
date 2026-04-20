import { TranslationContent } from "../translations";

export default function Products({ t }: { t: TranslationContent }) {
  return (
    <section id="products" className="px-6 py-24 max-w-5xl mx-auto">
      <h2 className="text-[10px] uppercase tracking-[0.3em] mb-16 text-zinc-400 font-bold border-b border-zinc-100 pb-4">
        {t.products.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {t.products.items.map((item, i) => (
          <div
            key={i}
            className="group border-b border-zinc-50 pb-12 transition-colors hover:border-black"
          >
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold tracking-tight">{item.name}</h3>
              <span className="bg-zinc-100 px-3 py-1 text-[10px] font-mono font-bold rounded-full">
                {item.spec}
              </span>
            </div>
            <p className="text-zinc-500 font-medium mb-4">{item.desc}</p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {item.longDesc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
