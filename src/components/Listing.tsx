import { motion } from "motion/react";
import { BedDouble, Bath, Square, MapPin } from "lucide-react";

const houses = [
  {
    id: 1,
    title: "Tipe Lavanya",
    price: "750 Juta",
    location: "Sektor 1, BSD City",
    beds: 3,
    baths: 2,
    sqft: 120,
    image: "/src/assets/images/living_room_modern_1779176004614.png",
    tag: "Terlaris",
  },
  {
    id: 2,
    title: "Tipe Emerald",
    price: "1.2 Milyar",
    location: "The Green, Cibubur",
    beds: 4,
    baths: 3,
    sqft: 185,
    image: "/src/assets/images/kitchen_minimalist_1779176022574.png",
    tag: "Modern",
  },
  {
    id: 3,
    title: "Tipe Serenity",
    price: "980 Juta",
    location: "Park Avenue, PIK 2",
    beds: 3,
    baths: 2,
    sqft: 145,
    image: "/src/assets/images/housing_garden_playground_1779176039981.png",
    tag: "Asri",
  },
];

interface ListingProps {
  onViewCatalog: () => void;
  onSelectHouse?: (houseId: number) => void;
}

export default function Listing({ onViewCatalog, onSelectHouse }: ListingProps) {
  return (
    <section id="units" className="py-24 bg-brand-paper">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-brand-teal uppercase tracking-widest text-xs font-bold mb-4 block">
              Pilihan Katalog Terlaris
            </span>
            <h2 className="serif text-4xl md:text-6xl font-light leading-tight">
              Investasi Berharga <br />
              <span className="italic">Keluarga</span> Anda
            </h2>
          </div>
          <button 
            onClick={onViewCatalog}
            className="text-xs uppercase tracking-[0.2em] font-bold border-b-2 border-brand-teal pb-2 hover:text-brand-teal transition-all cursor-pointer"
          >
            Lihat Semua Katalog
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {houses.map((house, idx) => (
            <motion.div
              key={house.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              onClick={() => onSelectHouse?.(house.id)}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/5] rounded-3xl mb-6 bg-brand-beige">
                <img
                  src={house.image}
                  alt={house.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest text-brand-teal">
                  {house.tag}
                </div>
              </div>

              <div className="flex justify-between items-start mb-2">
                <h3 className="serif text-2xl font-medium text-brand-ink">{house.title}</h3>
                <span className="text-brand-terracotta font-bold italic">{house.price}</span>
              </div>

              <div className="flex items-center gap-1 text-brand-ink/50 text-xs mb-6">
                <MapPin className="w-3 h-3 text-brand-teal" />
                {house.location}
              </div>

              <div className="flex justify-between items-center bg-brand-beige/50 p-4 rounded-2xl border border-brand-beige">
                <div className="flex flex-col items-center gap-1">
                  <BedDouble className="w-4 h-4 text-brand-teal" />
                  <span className="text-[10px] font-bold text-brand-ink">{house.beds} KT</span>
                </div>
                <div className="w-px h-8 bg-brand-teal/20" />
                <div className="flex flex-col items-center gap-1">
                  <Bath className="w-4 h-4 text-brand-teal" />
                  <span className="text-[10px] font-bold text-brand-ink">{house.baths} KM</span>
                </div>
                <div className="w-px h-8 bg-brand-teal/20" />
                <div className="flex flex-col items-center gap-1">
                  <Square className="w-4 h-4 text-brand-teal" />
                  <span className="text-[10px] font-bold text-brand-ink">{house.sqft} m²</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
