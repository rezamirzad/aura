import { TranslationContent } from "../translations";

export default function Process({ t }: { t: TranslationContent }) {
  return (
    <section className="px-6 py-24 max-w-5xl mx-auto border-t border-zinc-100">
      <h2 className="text-[10px] uppercase tracking-[0.3em] mb-16 text-zinc-400 font-bold">
        {t.process.title}
      </h2>
      <div className="space-y-12">
        {t.process.steps.map((step, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row gap-8 items-start border-b border-zinc-50 pb-12 group"
          >
            <span className="text-4xl font-bold text-zinc-100 group-hover:text-black transition-colors tabular-nums">
              0{i + 1}
            </span>
            <div>
              <h3 className="text-xl font-bold mb-2">{step.label}</h3>
              <p className="text-zinc-500 max-w-xl">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
