import { TranslationContent } from "../translations";

export default function Logistics({ t }: { t: TranslationContent }) {
  return (
    <section className="bg-zinc-50 py-24 px-6 border-y border-zinc-100">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <div className="md:w-1/2 order-2 md:order-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square rounded-xl overflow-hidden shadow-sm group bg-white border border-zinc-200">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=500"
                alt="Mfg 1"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
              />
            </div>
            <div className="aspect-square rounded-xl overflow-hidden shadow-sm group bg-white border border-zinc-200 translate-y-8">
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=500"
                alt="Mfg 2"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
              />
            </div>
          </div>
        </div>
        <div className="md:w-1/2 order-1 md:order-2">
          <h2 className="text-3xl font-bold mb-6 tracking-tight">
            {t.logistics.title}
          </h2>
          <p className="text-zinc-600 leading-relaxed text-lg mb-8">
            {t.logistics.text}
          </p>
          <div className="flex gap-8 border-t border-zinc-200 pt-8">
            <div>
              <p className="text-[10px] font-bold uppercase text-zinc-400">
                Lyon, FR
              </p>
              <p className="text-sm font-mono font-bold tracking-tighter">
                ISO_9001:2015
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-zinc-400">
                San Jose, CA
              </p>
              <p className="text-sm font-mono font-bold tracking-tighter">
                AS9100_REV_D
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
