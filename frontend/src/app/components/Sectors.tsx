import { TranslationContent } from "../translations";

const sectorImages = [
  "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800", // Aerospace
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800", // Robotics
  "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800", // Semiconductors
  "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=800", // Deep Sea
];

export default function Sectors({ t }: { t: TranslationContent }) {
  return (
    <section id="sectors" className="px-6 py-24 bg-zinc-900 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-end mb-16 border-b border-zinc-800 pb-8">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold italic">
            {t.sectors.title}
          </h2>
          <span className="text-[10px] font-mono text-zinc-600">
            SECTOR_SPECIFIC_ADAPTATION
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.sectors.list.map((sector, i) => (
            <div
              key={i}
              className="relative h-[400px] overflow-hidden rounded-xl group cursor-crosshair border border-zinc-700 shadow-2xl"
            >
              {/* Background Image: Bright and Full Color */}
              <img
                src={sectorImages[i]}
                alt={sector.name}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                loading="lazy"
              />

              {/* Overlay Content: Lightened to keep the photo bright */}
              <div className="relative h-full flex flex-col justify-between p-8 z-10 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent">
                <span className="text-[10px] font-mono text-white drop-shadow-md">
                  [{sector.icon}]
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-tight drop-shadow-lg text-white group-hover:translate-x-2 transition-transform duration-500">
                    {sector.name}
                  </h3>
                  <div className="w-0 group-hover:w-full h-px bg-white mt-4 transition-all duration-500 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
