import { TranslationContent } from "../translations";

export default function Stats({ t }: { t: TranslationContent }) {
  return (
    <section className="bg-zinc-900 py-16 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {t.stats.map((stat, i) => (
          <div key={i} className="flex flex-col border-l border-zinc-800 pl-8">
            <span className="text-white text-5xl font-bold tracking-tighter mb-2">
              {stat.value}
            </span>
            <span className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
