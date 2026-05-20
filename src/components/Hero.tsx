import { motion } from "motion/react";
import { ChevronRight, Play } from "lucide-react";

interface HeroProps {
  onViewChange: (view: "home" | "catalog") => void;
  onOpenVirtualTour: () => void;
}

export default function Hero({ onViewChange, onOpenVirtualTour }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with parallax-like feel */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-ink/40 z-10" />
        <img
          src="/src/assets/images/house_exterior_luxury_1779175988839.png"
          alt="Luxury House"
          className="w-full h-full object-cover scale-105"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1 bg-brand-paper/20 backdrop-blur-md text-brand-paper text-[10px] font-bold rounded-full mb-6 uppercase tracking-widest border border-brand-paper/30">
              Hunian Modern & Strategis - HomePath
            </span>
            <h1 className="serif text-brand-paper text-5xl md:text-8xl leading-[1.1] mb-8 font-light">
              Miliki Rumah Impian Lewat <span className="text-brand-terracotta italic">Ponsel</span> Anda.
            </h1>
            <p className="text-brand-paper/80 text-lg md:text-xl mb-12 font-light max-w-xl leading-relaxed">
              Jelajahi berbagai tipe perumahan modern di lokasi strategis dengan fitur virtual tour dan pemesanan unit langsung dari genggaman Anda.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button 
                onClick={() => onViewChange("catalog")}
                className="bg-brand-teal text-white px-8 py-5 rounded-full text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-xl shadow-brand-teal/20 cursor-pointer"
              >
                Lihat Katalog <ChevronRight className="w-4 h-4" />
              </button>
              <button 
                onClick={onOpenVirtualTour}
                className="bg-white/10 backdrop-blur-md border border-white/20 text-brand-paper px-8 py-5 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-white/25 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 text-brand-terracotta fill-brand-terracotta shrink-0 animate-pulse" /> Play Virtual Tour
              </button>
            </div>

            <div className="mt-8 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className={`w-12 h-12 rounded-full border-2 border-brand-paper bg-brand-teal/80 flex items-center justify-center text-white text-[9px] font-extrabold uppercase tracking-widest`}>
                    User
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-brand-paper">500+ Penghuni Puas</span>
                <span className="text-xs text-brand-paper/60 uppercase tracking-widest font-bold text-[9px]">Keluarga HomePath</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative vertical text */}
      <div className="hidden lg:block absolute right-12 bottom-12 z-20">
        <span className="[writing-mode:vertical-rl] rotate-180 uppercase tracking-[0.4em] text-[10px] text-brand-paper/40 font-semibold border-r border-brand-paper/20 pr-4">
          The Art of Modern Living
        </span>
      </div>
    </section>
  );
}
