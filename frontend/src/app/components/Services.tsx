import { TranslationContent } from "../translations";

export default function Services({ t }: { t: TranslationContent }) {
  return (
    <section
      id="services"
      className="px-6 py-24 border-t border-zinc-100 max-w-5xl mx-auto"
    >
      <h2 className="text-[10px] uppercase tracking-[0.3em] mb-16 text-zinc-400 font-bold">
        {t.services.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        {t.services.list.map((service, i) => (
          <div
            key={i}
            className="border-l-2 border-zinc-100 pl-6 hover:border-black transition-colors"
          >
            <h3 className="text-black text-lg mb-2 font-semibold">
              {service.title}
            </h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              {service.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
