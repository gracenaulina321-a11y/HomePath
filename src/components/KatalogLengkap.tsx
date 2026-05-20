import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, BedDouble, Bath, Square, MapPin, ArrowLeft, 
  Sparkles, Check, Phone, FileText, Compass, X, ArrowRight, ShieldCheck, CreditCard 
} from "lucide-react";

interface House {
  id: number;
  title: string;
  price: string;
  priceRaw: number; // in millions
  location: string;
  beds: number;
  baths: number;
  sqft: number; // building area
  landSize: number; // land area
  floors: number;
  electricity: string;
  garage: string;
  image: string;
  tag: string;
  description: string;
}

interface LandPlot {
  id: number;
  title: string;
  block: string;
  price: string;
  priceRaw: number; // in millions
  location: string;
  landSize: number;
  dimensions: string;
  frontage: string;
  direction: string;
  roadWidth: string;
  certificate: string;
  status: string;
  zone: string;
  description: string;
  recommendedUses: string[];
  sitePlan: {
    selected: number;
    parks: number[];
    road: "top" | "right" | "bottom" | "left";
  };
}

interface TourSlide {
  name: string;
  desc: string;
  img: string;
}

const housesCatalog: House[] = [
  {
    id: 1,
    title: "Tipe Lavanya",
    price: "750 Juta",
    priceRaw: 750,
    location: "Sektor 1, BSD City",
    beds: 3,
    baths: 2,
    sqft: 120,
    landSize: 150,
    floors: 2,
    electricity: "2200 VA",
    garage: "1 Mobil",
    image: "/src/assets/images/living_room_modern_1779176004614.png",
    tag: "Terlaris",
    description: "Hunian modern minimalis yang cocok untuk keluarga muda, terletak di lokasi strategis BSD Sektor 1 yang dekat dengan akses komuter dan sekolah berkualitas."
  },
  {
    id: 2,
    title: "Tipe Emerald",
    price: "1.2 Milyar",
    priceRaw: 1200,
    location: "The Green, Cibubur",
    beds: 4,
    baths: 3,
    sqft: 185,
    landSize: 200,
    floors: 2,
    electricity: "3500 VA",
    garage: "2 Mobil",
    image: "/src/assets/images/kitchen_minimalist_1779176022574.png",
    tag: "Modern",
    description: "Tipe hunian modern dengan area ruang tamu luas, detail material elegan, dan taman privasi belakang yang asri. Dirancang untuk kenyamanan keluarga."
  },
  {
    id: 3,
    title: "Tipe Serenity",
    price: "980 Juta",
    priceRaw: 980,
    location: "Park Avenue, PIK 2",
    beds: 3,
    baths: 2,
    sqft: 145,
    landSize: 160,
    floors: 2,
    electricity: "2200 VA",
    garage: "1 Mobil",
    image: "/src/assets/images/housing_garden_playground_1779176039981.png",
    tag: "Asri",
    description: "Menghadirkan harmoni alam tropis dengan konsep rancang bangun modern-tropis. Hemat energi dengan penataan ventilasi silang yang sangat alami."
  },
  {
    id: 4,
    title: "Tipe Grandis Lux",
    price: "2.1 Milyar",
    priceRaw: 2100,
    location: "Kawasan Elit Menteng, Jakarta",
    beds: 5,
    baths: 4,
    sqft: 280,
    landSize: 320,
    floors: 3,
    electricity: "5500 VA",
    garage: "3 Mobil",
    image: "/src/assets/images/house_exterior_luxury_1779175988839.png",
    tag: "Mewah",
    description: "Masterpiece real estate dengan desain neo-klasik elegan, area spa pribadi, private pool, serta fitur Smart Security tercanggih."
  },
  {
    id: 5,
    title: "Tipe Cassia Cozy",
    price: "620 Juta",
    priceRaw: 620,
    location: "Grand Depok City, Depok",
    beds: 2,
    baths: 1,
    sqft: 85,
    landSize: 110,
    floors: 1,
    electricity: "1300 VA",
    garage: "1 Mobil",
    image: "/src/assets/images/living_room_modern_1779176004614.png",
    tag: "Terlaris",
    description: "Smart compact house dengan denah fungsional tinggi yang memaksimalkan sirkulasi udara dan intensitas cahaya matahari pagi."
  },
  {
    id: 6,
    title: "Tipe Valeriana",
    price: "1.6 Milyar",
    priceRaw: 1600,
    location: "Boulevard Kelapa Gading",
    beds: 4,
    baths: 3,
    sqft: 220,
    landSize: 240,
    floors: 2,
    electricity: "4400 VA",
    garage: "2 Mobil",
    image: "/src/assets/images/kitchen_minimalist_1779176022574.png",
    tag: "Modern",
    description: "Dilengkapi dengan sistem otomatisasi hunian termutakhir di lokasi komersial prima, memudahkan mobilitas dinamis harian Anda."
  }
];

const landPlotsCatalog: LandPlot[] = [
  {
    id: 1,
    title: "Kapling Aster 08",
    block: "Blok A-08",
    price: "430 Juta",
    priceRaw: 430,
    location: "Sektor 1, BSD City",
    landSize: 144,
    dimensions: "9 x 16 m",
    frontage: "9 m",
    direction: "Timur",
    roadWidth: "ROW 10 m",
    certificate: "SHM",
    status: "Siap Bangun",
    zone: "Residential",
    description: "Kapling siap bangun di baris tengah cluster dengan akses dekat taman komunal dan jalan lingkungan lebar.",
    recommendedUses: ["Rumah 2 Lantai", "Taman Depan", "Carport 2 Mobil"],
    sitePlan: { selected: 5, parks: [3, 11], road: "bottom" }
  },
  {
    id: 2,
    title: "Kapling Nara Corner",
    block: "Blok C-12",
    price: "685 Juta",
    priceRaw: 685,
    location: "The Green, Cibubur",
    landSize: 210,
    dimensions: "10 x 21 m",
    frontage: "10 m",
    direction: "Selatan",
    roadWidth: "ROW 12 m",
    certificate: "SHM",
    status: "Hook",
    zone: "Residential",
    description: "Kapling hook dengan dua muka jalan, cocok untuk hunian keluarga yang membutuhkan taman samping lebih lega.",
    recommendedUses: ["Rumah Hook", "Side Garden", "Private Courtyard"],
    sitePlan: { selected: 4, parks: [2, 10], road: "right" }
  },
  {
    id: 3,
    title: "Kapling Palma 21",
    block: "Blok P-21",
    price: "520 Juta",
    priceRaw: 520,
    location: "Park Avenue, PIK 2",
    landSize: 168,
    dimensions: "8 x 21 m",
    frontage: "8 m",
    direction: "Utara",
    roadWidth: "ROW 9 m",
    certificate: "SHM",
    status: "Dekat Taman",
    zone: "Residential",
    description: "Kapling dekat area hijau cluster dengan proporsi memanjang yang ideal untuk layout rumah tropis modern.",
    recommendedUses: ["Rumah Tropis", "Inner Court", "Ruang Keluarga Terbuka"],
    sitePlan: { selected: 6, parks: [3, 7, 11], road: "left" }
  },
  {
    id: 4,
    title: "Kapling Magnolia 17",
    block: "Blok M-17",
    price: "575 Juta",
    priceRaw: 575,
    location: "Sektor 1, BSD City",
    landSize: 180,
    dimensions: "9 x 20 m",
    frontage: "9 m",
    direction: "Barat",
    roadWidth: "ROW 10 m",
    certificate: "SHM",
    status: "Cluster Tengah",
    zone: "Residential",
    description: "Kapling tengah cluster dengan bentuk tanah proporsional, cocok untuk rumah keluarga dengan taman belakang privat.",
    recommendedUses: ["Rumah 2 Lantai", "Taman Belakang", "Ruang Kerja"],
    sitePlan: { selected: 9, parks: [0, 4], road: "top" }
  },
  {
    id: 5,
    title: "Kapling Cendana 03",
    block: "Blok D-03",
    price: "395 Juta",
    priceRaw: 395,
    location: "Grand Depok City, Depok",
    landSize: 120,
    dimensions: "8 x 15 m",
    frontage: "8 m",
    direction: "Timur",
    roadWidth: "ROW 8 m",
    certificate: "SHM",
    status: "Compact",
    zone: "Residential",
    description: "Kapling compact dengan harga lebih ringan untuk pembangunan hunian pertama yang efisien dan mudah dirawat.",
    recommendedUses: ["Rumah Compact", "Carport 1 Mobil", "Teras Depan"],
    sitePlan: { selected: 1, parks: [6, 10], road: "bottom" }
  },
  {
    id: 6,
    title: "Kapling Sagara 15",
    block: "Blok S-15",
    price: "740 Juta",
    priceRaw: 740,
    location: "Park Avenue, PIK 2",
    landSize: 240,
    dimensions: "12 x 20 m",
    frontage: "12 m",
    direction: "Selatan",
    roadWidth: "ROW 12 m",
    certificate: "SHM",
    status: "Lebar Muka",
    zone: "Residential",
    description: "Kapling lebar dengan muka 12 meter yang memberi fleksibilitas fasad luas dan layout ruang terbuka.",
    recommendedUses: ["Fasad Lebar", "Carport 2 Mobil", "Kolam Mini"],
    sitePlan: { selected: 8, parks: [3, 4, 11], road: "right" }
  },
  {
    id: 7,
    title: "Kapling Akasia 26",
    block: "Blok A-26",
    price: "610 Juta",
    priceRaw: 610,
    location: "The Green, Cibubur",
    landSize: 192,
    dimensions: "8 x 24 m",
    frontage: "8 m",
    direction: "Utara",
    roadWidth: "ROW 10 m",
    certificate: "SHM",
    status: "View Hijau",
    zone: "Residential",
    description: "Kapling memanjang menghadap area hijau cluster, ideal untuk rumah dengan bukaan belakang dan sirkulasi alami.",
    recommendedUses: ["Rumah Memanjang", "Taman Dalam", "Void Tengah"],
    sitePlan: { selected: 2, parks: [7, 11], road: "left" }
  },
  {
    id: 8,
    title: "Kapling Jati 09",
    block: "Blok J-09",
    price: "825 Juta",
    priceRaw: 825,
    location: "Boulevard Kelapa Gading",
    landSize: 260,
    dimensions: "10 x 26 m",
    frontage: "10 m",
    direction: "Barat",
    roadWidth: "ROW 14 m",
    certificate: "SHM",
    status: "Boulevard",
    zone: "Residential",
    description: "Kapling di koridor boulevard dengan akses jalan luas, cocok untuk hunian representatif dengan halaman depan lapang.",
    recommendedUses: ["Rumah Besar", "Drop-off Area", "Taman Depan"],
    sitePlan: { selected: 10, parks: [0, 3], road: "bottom" }
  },
  {
    id: 9,
    title: "Kapling Amara 31",
    block: "Blok R-31",
    price: "455 Juta",
    priceRaw: 455,
    location: "Grand Depok City, Depok",
    landSize: 135,
    dimensions: "9 x 15 m",
    frontage: "9 m",
    direction: "Selatan",
    roadWidth: "ROW 8 m",
    certificate: "SHM",
    status: "Siap Bangun",
    zone: "Residential",
    description: "Kapling siap bangun dengan lebar muka nyaman untuk denah rumah tumbuh dan ruang keluarga terbuka.",
    recommendedUses: ["Rumah Tumbuh", "Teras Lebar", "Dapur Terbuka"],
    sitePlan: { selected: 7, parks: [1, 9], road: "top" }
  }
];

const unsplashImage = (photoId: string) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&fm=jpg&q=80&w=1800`;

const defaultTourSlides: TourSlide[] = [
  { name: "Fasad Depan", desc: "Desain arsitektur modern & asri", img: "/src/assets/images/house_exterior_luxury_1779175988839.png" },
  { name: "Ruang Keluarga", desc: "Sumbu kebersamaan yang hangat", img: "/src/assets/images/living_room_modern_1779176004614.png" },
  { name: "Dapur Minimalis", desc: "Penataan efisien siap pakai", img: "/src/assets/images/kitchen_minimalist_1779176022574.png" },
  { name: "Taman Belakang", desc: "Area bermain & bersantai pribadi", img: "/src/assets/images/housing_garden_playground_1779176039981.png" },
];

const houseTourSlides: Record<number, TourSlide[]> = {
  1: [
    { name: "Fasad Depan", desc: "Fasad tropis terang dengan taman depan yang lapang", img: "/src/assets/images/house_exterior_luxury_1779175988839.png" },
    { name: "Ruang Keluarga", desc: "Ruang keluarga hangat dengan bukaan kaca menghadap hijau", img: "/src/assets/images/living_room_modern_1779176004614.png" },
    { name: "Dapur Minimalis", desc: "Dapur kayu terang dengan island marmer fungsional", img: "/src/assets/images/kitchen_minimalist_1779176022574.png" },
    { name: "Taman Belakang", desc: "Area bermain dan taman keluarga yang ramah anak", img: "/src/assets/images/housing_garden_playground_1779176039981.png" },
  ],
  2: [
    { name: "Fasad Depan", desc: "Fasad beton modern dengan taman zen dan kolam reflektif", img: unsplashImage("photo-1758448756207-54505680d130") },
    { name: "Ruang Keluarga", desc: "Ruang keluarga elegan dengan sofa besar dan panel marmer gelap", img: unsplashImage("photo-1758448755778-90ebf4d0f1e7") },
    { name: "Dapur Minimalis", desc: "Dapur island abu-abu dengan kabinet tinggi dan bar stool", img: unsplashImage("photo-1760072513457-651955c7074d") },
    { name: "Taman Belakang", desc: "Backyard dengan pool, patio, dan area duduk santai", img: unsplashImage("photo-1634923295030-730da9900a2d") },
  ],
  3: [
    { name: "Fasad Depan", desc: "Fasad putih coastal dengan lanskap tropis rapi", img: unsplashImage("photo-1757361652977-218a1173e8d6") },
    { name: "Ruang Keluarga", desc: "Ruang keluarga double-height dengan suasana resort tropis", img: unsplashImage("photo-1760067537639-0fb475c87657") },
    { name: "Dapur Minimalis", desc: "Dapur putih bersih dengan island marmer dan pencahayaan lembut", img: unsplashImage("photo-1665067687320-a21e174ed245") },
    { name: "Taman Belakang", desc: "Teras rooftop hijau dengan seating modern", img: unsplashImage("photo-1776363284806-873eeef565a7") },
  ],
  4: [
    { name: "Fasad Depan", desc: "Rumah modern di lanskap tropis dengan nuansa privat", img: unsplashImage("photo-1757840362270-10042c8861d2") },
    { name: "Ruang Keluarga", desc: "Living room terang dengan sofa putih dan fireplace", img: unsplashImage("photo-1771371097061-3befd4b71b59") },
    { name: "Dapur Minimalis", desc: "Dapur mewah dengan kabinet kontemporer dan island panjang", img: unsplashImage("photo-1768039049615-4663525f440c") },
    { name: "Taman Belakang", desc: "Taman belakang luas dengan pool dan pergola", img: unsplashImage("photo-1634923295030-730da9900a2d") },
  ],
  5: [
    { name: "Fasad Depan", desc: "Cluster hijau di lereng tropis dengan balkon terbuka", img: unsplashImage("photo-1768348256583-129b0cc812c2") },
    { name: "Ruang Keluarga", desc: "Ruang keluarga minimalis dengan jendela besar dan sofa nyaman", img: unsplashImage("photo-1757924461488-ef9ad0670978") },
    { name: "Dapur Minimalis", desc: "Dapur compact modern dengan island dan kabinet bersih", img: unsplashImage("photo-1771862956369-c840b0a1fc9d") },
    { name: "Taman Belakang", desc: "Area taman belakang mungil untuk bersantai harian", img: "/src/assets/images/housing_garden_playground_1779176039981.png" },
  ],
  6: [
    { name: "Fasad Depan", desc: "Fasad modern berbingkai kaca dengan halaman hijau", img: unsplashImage("photo-1758448756207-54505680d130") },
    { name: "Ruang Keluarga", desc: "Ruang keluarga luas dengan furniture kayu dan bukaan taman", img: unsplashImage("photo-1758448511322-8bfc73daf606") },
    { name: "Dapur Minimalis", desc: "Dapur kontemporer dengan island dan area living terbuka", img: unsplashImage("photo-1772567733041-cda6cb268953") },
    { name: "Taman Belakang", desc: "Teras taman modern dengan elemen beton dan tanaman tropis", img: unsplashImage("photo-1776363284806-873eeef565a7") },
  ],
};

interface KatalogLengkapProps {
  onBack: () => void;
  preselectedHouseId?: number | null;
}

export default function KatalogLengkap({ onBack, preselectedHouseId }: KatalogLengkapProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("Semua");
  const [priceRange, setPriceRange] = useState<number>(2500); // Max budget raw price slider
  const [selectedHouse, setSelectedHouse] = useState<House | null>(null);
  const [selectedPlot, setSelectedPlot] = useState<LandPlot | null>(null);
  
  // Load preselected house if passed from home preview
  useEffect(() => {
    if (preselectedHouseId) {
      const found = housesCatalog.find((h) => h.id === preselectedHouseId);
      if (found) {
        setSelectedHouse(found);
        setIsVirtualTouring(false);
        setActiveTourSlide(0);
      }
    }
  }, [preselectedHouseId]);

  // Virtual tour view active slide index inside detail modal
  const [activeTourSlide, setActiveTourSlide] = useState(0);
  const [isVirtualTouring, setIsVirtualTouring] = useState(false);
  const [successBooking, setSuccessBooking] = useState(false);
  const [successDpPayment, setSuccessDpPayment] = useState(false);
  const [dpPercent, setDpPercent] = useState(10);
  const [hotspotMessage, setHotspotMessage] = useState<string | null>(null);

  // Clear hotspot message on manual slide change
  useEffect(() => {
    setHotspotMessage(null);
  }, [activeTourSlide]);

  useEffect(() => {
    setSuccessDpPayment(false);
    setDpPercent(10);
  }, [selectedHouse?.id]);

  const handleHotspotClick = (type: "blue" | "red") => {
    if (activeTourSlide === 0) {
      if (type === "blue") {
        setHotspotMessage("💡 Lampu dirancang LED hemat energi Smart System & aman ramah iklim!");
      } else {
        setHotspotMessage("🚪 Klik Pintu Utama! Membawa Anda masuk menjumpai Ruang Keluarga...");
        setTimeout(() => {
          setActiveTourSlide(1);
        }, 1200);
      }
    } else if (activeTourSlide === 1) {
      if (type === "blue") {
        setHotspotMessage("🍃 Penataan Plafon Tinggi (High-Ceiling) menyejukkan hembusan angin alami.");
      } else {
        setHotspotMessage("🍳 Mengalihkan pandangan Anda menuju ke arah Dapur Minimalis siap pakai...");
        setTimeout(() => {
          setActiveTourSlide(2);
        }, 1200);
      }
    } else if (activeTourSlide === 2) {
      if (type === "blue") {
        setHotspotMessage("🪵 Konter Meja Dapur Solid beralaskan material pilihan.");
      } else {
        setHotspotMessage("🌸 Memandu Anda melangkah ke Area Taman Belakang & Playground asri...");
        setTimeout(() => {
          setActiveTourSlide(3);
        }, 1200);
      }
    } else if (activeTourSlide === 3) {
      if (type === "blue") {
        setHotspotMessage("💦 Sistem drainase ramah lingkungan anti-genangan & anti-banjir.");
      } else {
        setHotspotMessage("🏡 Memutar kembali pandangan Anda melihat Fasad Depan rumah...");
        setTimeout(() => {
          setActiveTourSlide(0);
        }, 1200);
      }
    }
  };

  const tags = ["Semua", "Terlaris", "Modern", "Asri", "Mewah"];

  const filteredHouses = useMemo(() => {
    return housesCatalog.filter((house) => {
      const matchesSearch = 
        house.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        house.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesTag = selectedTag === "Semua" || house.tag === selectedTag;
      const matchesPrice = house.priceRaw <= priceRange;

      return matchesSearch && matchesTag && matchesPrice;
    });
  }, [searchQuery, selectedTag, priceRange]);

  const filteredLandPlots = useMemo(() => {
    return landPlotsCatalog.filter((plot) => {
      const matchesSearch =
        plot.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plot.block.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plot.location.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesSearch && plot.priceRaw <= priceRange;
    });
  }, [searchQuery, priceRange]);

  const tourSlides = selectedHouse ? houseTourSlides[selectedHouse.id] ?? defaultTourSlides : defaultTourSlides;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessBooking(true);
    setTimeout(() => {
      setSuccessBooking(false);
    }, 4500);
  };

  const handleDpPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessDpPayment(true);
    setTimeout(() => {
      setSuccessDpPayment(false);
    }, 5500);
  };

  const formatRupiahFromMillions = (amount: number) => {
    if (amount >= 1000) {
      const billions = amount / 1000;
      return `Rp ${new Intl.NumberFormat("id-ID", {
        maximumFractionDigits: 1,
      }).format(billions)} Miliar`;
    }

    return `Rp ${new Intl.NumberFormat("id-ID", {
      maximumFractionDigits: 0,
    }).format(amount)} Juta`;
  };

  return (
    <section className="min-h-screen bg-brand-paper pt-32 pb-24 relative">
      <div className="container mx-auto px-6">
        
        {/* Back Button & Title */}
        <div className="mb-12">
          <button 
            id="back-to-home-btn"
            onClick={onBack}
            className="flex items-center gap-3 text-xs uppercase tracking-widest font-bold text-brand-teal hover:text-brand-ink transition-colors group mb-6"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
            Kembali ke Beranda
          </button>
          
          <span className="inline-block px-4 py-1 bg-brand-beige text-brand-teal text-[10px] font-bold rounded-full mb-4 uppercase tracking-widest">
            Katalog Lengkap HomePath
          </span>
          <h1 className="serif text-4xl md:text-6xl font-light text-brand-ink leading-tight">
            Temukan Ruang <span className="italic text-brand-terracotta">Impian Anda</span>
          </h1>
          <p className="text-brand-ink/50 text-sm max-w-xl mt-4 font-light">
            Saring dan cari properti impian berdasarkan budget, jenis unit, maupun lokasi terbaik yang terintegrasi di kawasan satelit pilihan.
          </p>
        </div>

        {/* Filters Section */}
        <div className="bg-brand-beige/20 border border-brand-beige rounded-[2rem] p-6 md:p-8 mb-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end">
            
            {/* Search Input */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40">
                Pencarian Tipe Properti
              </label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-teal" />
                <input
                  type="text"
                  placeholder="Cari tipe rumah (misal: Lavanya)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-brand-beige rounded-full py-3 pl-12 pr-6 text-sm text-brand-ink outline-none focus:ring-1 focus:ring-brand-teal"
                />
              </div>
            </div>

            {/* Price Slider Filter */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40">
                  Batasan Budget Maksimal
                </label>
                <span className="text-xs text-brand-teal font-bold font-mono">
                  {priceRange >= 2100 ? "Semua Budget" : `≤ Rp ${priceRange} Juta`}
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="2500"
                step="100"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-brand-teal cursor-pointer h-1.5 bg-brand-beige rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] text-brand-ink/40 font-mono mt-1">
                <span>Rp 500jt</span>
                <span>Rp 1.5M</span>
                <span>Rp 2.5M+</span>
              </div>
            </div>

            {/* Quick Summary Active Info */}
            <div className="flex items-center justify-between lg:justify-end gap-4 text-brand-ink/50 text-xs py-2">
              <span>Menampilkan <strong>{filteredHouses.length}</strong> tipe dan <strong>{filteredLandPlots.length}</strong> kapling</span>
              {(searchQuery !== "" || selectedTag !== "Semua" || priceRange < 2500) && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedTag("Semua");
                    setPriceRange(2500);
                  }}
                  className="text-[10px] uppercase tracking-widest font-bold text-brand-terracotta hover:underline"
                >
                  Reset Filter
                </button>
              )}
            </div>

          </div>

          {/* Tags Pills Row */}
          <div className="border-t border-brand-beige/50 pt-6 mt-6 flex flex-wrap gap-2 items-center">
            <span className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 mr-4">
              Kategori Tipe:
            </span>
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${
                  selectedTag === tag
                    ? "bg-brand-teal text-white shadow-md shadow-brand-teal/10"
                    : "bg-white border border-brand-beige text-brand-ink/60 hover:bg-brand-beige/20"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Grid */}
        {filteredHouses.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 bg-brand-beige/10 rounded-[3rem] border border-dashed border-brand-beige"
          >
            <p className="serif text-3xl font-light text-brand-ink/40 italic mb-3">Unit tidak ditemukan.</p>
            <p className="text-xs text-brand-ink/30 uppercase tracking-widest">Silakan coba lakukan pencarian ulang dengan kata kunci lain.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredHouses.map((house, idx) => (
                <motion.div
                  key={house.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => {
                    setSelectedHouse(house);
                    setIsVirtualTouring(false);
                    setActiveTourSlide(0);
                  }}
                  className="group cursor-pointer bg-white rounded-[3rem] overflow-hidden border border-brand-beige shadow-sm hover:shadow-xl hover:shadow-brand-teal/5 transition-all duration-500 flex flex-col h-full"
                >
                  <div className="relative overflow-hidden aspect-[4/3] bg-brand-beige min-h-[220px]">
                    <img
                      src={house.image}
                      alt={house.title}
                      className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] uppercase font-bold tracking-widest text-brand-teal shadow-sm border border-brand-beige">
                      {house.tag}
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="serif text-2xl font-light text-brand-ink group-hover:text-brand-teal transition-colors">
                          {house.title}
                        </h3>
                        <span className="text-brand-terracotta font-serif font-bold italic text-lg leading-none">
                          {house.price}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-brand-ink/50 text-xs mb-4">
                        <MapPin className="w-3..5 h-3.5 text-brand-teal shrink-0" />
                        <span className="truncate">{house.location}</span>
                      </div>

                      <p className="text-brand-ink/60 text-xs font-light leading-relaxed mb-6 line-clamp-2">
                        {house.description}
                      </p>
                    </div>

                    <div>
                      {/* Specs pills row */}
                      <div className="grid grid-cols-3 gap-2 bg-brand-paper/80 p-3 rounded-2xl border border-brand-beige mb-6">
                        <div className="flex flex-col items-center justify-center text-center">
                          <BedDouble className="w-4 h-4 text-brand-teal mb-1" />
                          <span className="text-[9px] font-bold text-brand-ink uppercase tracking-tighter">{house.beds} KT</span>
                        </div>
                        <div className="w-px h-8 bg-brand-beige/90 self-center justify-self-center" />
                        <div className="flex flex-col items-center justify-center text-center">
                          <Bath className="w-4 h-4 text-brand-teal mb-1" />
                          <span className="text-[9px] font-bold text-brand-ink uppercase tracking-tighter">{house.baths} KM</span>
                        </div>
                        <div className="w-px h-8 bg-brand-beige/90 self-center justify-self-center" />
                        <div className="flex flex-col items-center justify-center text-center">
                          <Square className="w-4 h-4 text-brand-teal mb-1" />
                          <span className="text-[9px] font-bold text-brand-ink uppercase tracking-tighter">{house.sqft} M²</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-brand-teal group-hover:translate-x-1 transition-transform">
                        <span className="text-[10px] uppercase tracking-widest font-bold">Detail Spesifikasi</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Land plot catalog */}
        <section className="mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-teal block mb-3">
                Pilihan Kapling
              </span>
              <h2 className="serif text-3xl md:text-5xl font-light text-brand-ink leading-tight">
                Kapling Siap <span className="italic text-brand-terracotta">Bangun</span>
              </h2>
              <p className="text-brand-ink/50 text-sm max-w-2xl mt-3 font-light">
                Pilih tanah kavling berdasarkan ukuran, arah hadap, akses jalan, dan posisi blok sebelum menentukan rancangan rumah.
              </p>
            </div>
            <div className="bg-brand-teal text-white rounded-2xl px-5 py-4 min-w-40">
              <span className="text-[9px] uppercase tracking-widest font-bold text-white/70 block mb-1">Tersedia</span>
              <strong className="serif text-3xl font-light">{filteredLandPlots.length}</strong>
              <span className="text-xs ml-1">kapling</span>
            </div>
          </div>

          {filteredLandPlots.length === 0 ? (
            <div className="text-center py-14 bg-brand-beige/10 rounded-2xl border border-dashed border-brand-beige">
              <p className="serif text-2xl font-light text-brand-ink/40 italic mb-2">Kapling tidak ditemukan.</p>
              <p className="text-xs text-brand-ink/30 uppercase tracking-widest">Coba ubah pencarian atau batas budget.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredLandPlots.map((plot, idx) => (
                <motion.button
                  key={plot.id}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  onClick={() => setSelectedPlot(plot)}
                  className="group text-left bg-white rounded-2xl border border-brand-beige overflow-hidden shadow-sm hover:shadow-xl hover:shadow-brand-teal/5 transition-all"
                >
                  <div className="bg-brand-ink p-5">
                    <div className="grid grid-cols-4 gap-2 h-36">
                      {Array.from({ length: 12 }).map((_, cellIdx) => {
                        const isSelected = cellIdx === plot.sitePlan.selected;
                        const isPark = plot.sitePlan.parks.includes(cellIdx);
                        const row = Math.floor(cellIdx / 4);
                        const col = cellIdx % 4;
                        const isRoad =
                          (plot.sitePlan.road === "top" && row === 0) ||
                          (plot.sitePlan.road === "right" && col === 3) ||
                          (plot.sitePlan.road === "bottom" && row === 2) ||
                          (plot.sitePlan.road === "left" && col === 0);
                        return (
                          <div
                            key={cellIdx}
                            className={`rounded-lg border flex items-center justify-center text-[8px] uppercase font-bold tracking-widest ${
                              isSelected
                                ? "bg-brand-terracotta text-white border-brand-terracotta"
                              : isPark
                                  ? "bg-brand-teal/40 text-brand-paper border-brand-teal/50"
                                : isRoad
                                  ? "bg-white/20 text-white/45 border-white/10"
                                  : "bg-white/10 text-white/30 border-white/10"
                            }`}
                          >
                            {isSelected ? plot.block.split("-")[1] : isPark ? "Taman" : isRoad ? "ROW" : ""}
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-4 flex items-center justify-between text-white">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-white/50">{plot.block}</span>
                      <span className="bg-white/10 border border-white/10 rounded-full px-3 py-1 text-[9px] uppercase tracking-widest font-bold">{plot.status}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="serif text-2xl font-light text-brand-ink group-hover:text-brand-teal transition-colors">{plot.title}</h3>
                      <span className="text-brand-terracotta font-serif font-bold italic text-lg whitespace-nowrap">{plot.price}</span>
                    </div>
                    <div className="flex items-center gap-2 text-brand-ink/50 text-xs mb-5">
                      <MapPin className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                      <span className="truncate">{plot.location}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-5">
                      <div className="bg-brand-paper border border-brand-beige rounded-xl p-3 text-center">
                        <span className="text-[8px] uppercase tracking-widest font-bold text-brand-ink/35 block mb-1">Luas</span>
                        <strong className="text-xs text-brand-ink">{plot.landSize} m2</strong>
                      </div>
                      <div className="bg-brand-paper border border-brand-beige rounded-xl p-3 text-center">
                        <span className="text-[8px] uppercase tracking-widest font-bold text-brand-ink/35 block mb-1">Hadap</span>
                        <strong className="text-xs text-brand-ink">{plot.direction}</strong>
                      </div>
                      <div className="bg-brand-paper border border-brand-beige rounded-xl p-3 text-center">
                        <span className="text-[8px] uppercase tracking-widest font-bold text-brand-ink/35 block mb-1">Jalan</span>
                        <strong className="text-xs text-brand-ink">{plot.roadWidth}</strong>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-brand-teal">
                      <span className="text-[10px] uppercase tracking-widest font-bold">Lihat Detail Kapling</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </section>

      </div>

      {/* House Specification & Virtual Tour Modal */}
      <AnimatePresence>
        {selectedHouse && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-ink/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className={`bg-brand-paper text-brand-ink w-full rounded-[3rem] overflow-hidden shadow-2xl relative my-8 transition-all ${
                isVirtualTouring ? "max-w-7xl" : "max-w-5xl"
              }`}
            >
              
              {/* Close Button */}
              <button 
                id="close-modal-btn"
                onClick={() => setSelectedHouse(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-brand-ink hover:bg-brand-terracotta hover:text-white transition-colors border border-brand-beige shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              <div className={`grid grid-cols-1 ${
                isVirtualTouring ? "xl:grid-cols-[minmax(0,1.35fr)_minmax(380px,0.8fr)]" : "lg:grid-cols-2"
              }`}>
                
                {/* Left Side: Images & Virtual Tour Display */}
                <div className={`bg-brand-ink flex flex-col justify-between relative min-h-[420px] ${
                  isVirtualTouring ? "lg:min-h-[680px]" : "lg:min-h-0"
                }`}>
                  
                  {/* Dynamic Rendering based on whether Virtual Tour mode is selected */}
                  <div className="relative flex-1 bg-brand-ink">
                    <AnimatePresence mode="wait">
                      {!isVirtualTouring ? (
                        <motion.div 
                          key="static"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="w-full h-full absolute inset-0"
                        >
                          <img 
                            src={selectedHouse.image} 
                            alt={selectedHouse.title} 
                            className="w-full h-full object-cover opacity-90"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/90 to-transparent p-8 pt-20">
                            <span className="inline-block px-4 py-1 bg-brand-terracotta text-white text-[9px] font-bold rounded-full mb-3 uppercase tracking-widest">
                              {selectedHouse.tag}
                            </span>
                            <h3 className="serif text-3xl md:text-4xl text-white font-light">{selectedHouse.title}</h3>
                            <p className="text-brand-paper/60 text-xs flex items-center gap-1.5 mt-2">
                              <MapPin className="w-3.5 h-3.5 text-brand-teal" />
                              {selectedHouse.location}
                            </p>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div 
                          key="virtual"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="w-full h-full absolute inset-0 bg-brand-ink flex flex-col justify-between"
                        >
                          {/* Simulated Interactive Panorama */}
                          <div className="relative flex-1 bg-black overflow-hidden group">
                            <motion.img 
                              key={activeTourSlide}
                              initial={{ opacity: 0, scale: 1.15, rotate: 1 }}
                              animate={{ opacity: 1, scale: 1.05, rotate: 0 }}
                              transition={{ duration: 1.2 }}
                              src={tourSlides[activeTourSlide].img} 
                              alt="Panorama view" 
                              className="w-full h-full object-cover grayscale-[10%] opacity-85 hover:scale-100 transition-transform duration-1000"
                              referrerPolicy="no-referrer"
                            />
                            
                            {/* Directional compass HUD */}
                            <div className="absolute top-6 left-6 bg-brand-ink/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                              <Compass className="w-4 h-4 text-brand-terracotta animate-spin" style={{ animationDuration: '8s' }} />
                              <span className="text-[10px] font-mono text-white/90 uppercase tracking-widest">{tourSlides[activeTourSlide].name} (360° Act.)</span>
                            </div>

                            {/* Hotspots indicators overlay */}
                            <button 
                              onClick={() => handleHotspotClick("blue")}
                              title="Klik untuk info area"
                              className="absolute top-1/2 left-1/3 w-10 h-10 rounded-full border-4 border-white/40 bg-brand-teal/80 flex items-center justify-center animate-pulse cursor-pointer hover:bg-brand-teal hover:scale-110 active:scale-95 transition-all outline-none"
                            >
                              <Compass className="w-4 h-4 text-white" />
                            </button>

                            <button 
                              onClick={() => handleHotspotClick("red")}
                              title="Klik untuk navigasi ruang"
                              className="absolute top-1/3 right-1/4 w-10 h-10 rounded-full border-4 border-white/40 bg-brand-terracotta/80 flex items-center justify-center animate-pulse cursor-pointer hover:bg-brand-terracotta hover:scale-110 active:scale-95 transition-all outline-none"
                            >
                              <Compass className="w-4 h-4 text-white animate-spin" style={{ animationDuration: "6s" }} />
                            </button>

                            {/* Hotspot interaction info card */}
                            <AnimatePresence>
                              {hotspotMessage && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                  className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md text-brand-ink px-6 py-4 rounded-3xl shadow-xl border border-brand-beige text-xs font-sans font-medium flex items-center justify-center gap-3.5 max-w-xs text-center z-20"
                                >
                                  <Sparkles className="w-5 h-5 text-brand-teal shrink-0 animate-bounce" />
                                  <span>{hotspotMessage}</span>
                                </motion.div>
                              )}
                            </AnimatePresence>

                            {/* Info text at top right */}
                            <span className="absolute bottom-6 left-6 bg-brand-ink/90 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 text-xs text-white/80 max-w-xs">
                              <strong>Keterangan:</strong> {tourSlides[activeTourSlide].desc}
                            </span>
                          </div>

                          {/* Navigation buttons */}
                          <div className="bg-brand-ink/95 border-t border-brand-paper/10 p-4 shrink-0 grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {tourSlides.map((slide, sIdx) => (
                              <button
                                key={slide.name}
                                onClick={() => setActiveTourSlide(sIdx)}
                                className={`min-h-10 px-3 py-2 rounded-full text-[8px] md:text-[9px] uppercase tracking-widest font-bold font-sans transition-all leading-tight ${
                                  activeTourSlide === sIdx
                                    ? "bg-brand-teal text-white shadow-lg"
                                    : "bg-white/5 text-brand-paper/50 hover:bg-white/10 border border-white/10"
                                }`}
                              >
                                {slide.name}
                              </button>
                            ))}
                          </div>

                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Toggle Mode Control Bar */}
                  <div className="bg-brand-ink border-t border-white/10 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 z-10 shrink-0">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-brand-paper/50">
                      {!isVirtualTouring ? "Photo Galeri" : "Simulasi 3D Tour Aktif"}
                    </span>
                    <button
                      onClick={() => setIsVirtualTouring(!isVirtualTouring)}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${
                        isVirtualTouring 
                          ? "bg-brand-terracotta text-white shadow-lg" 
                          : "bg-brand-teal text-white hover:bg-brand-teal/80"
                      }`}
                    >
                      <Compass className="w-4 h-4" /> 
                      {isVirtualTouring ? "Tutup Virtual Tour" : "Aktifkan Virtual Tour"}
                    </button>
                  </div>

                </div>

                {/* Right Side: Specs and quick booking form */}
                <div className="p-8 md:p-12 max-h-[85vh] overflow-y-auto">
                  
                  {/* Unit Title & Tag */}
                  <div className="border-b border-brand-beige pb-6 mb-8">
                    <h3 className="serif text-4xl text-brand-ink leading-none mb-3">{selectedHouse.title}</h3>
                    <div className="flex items-center gap-4 flex-wrap">
                      <span className="text-brand-terracotta font-serif font-bold italic text-2xl">
                        Rp {selectedHouse.price}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal/30" />
                      <span className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/50 bg-brand-beige/50 px-3 py-1 rounded-full">
                        Suku Bunga KPR Efektif Mulai 4.2%
                      </span>
                    </div>
                  </div>

                  {/* Description Box */}
                  <div className="mb-8">
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 mb-3">Deskripsi Produk</h4>
                    <p className="text-brand-ink/70 text-xs md:text-sm font-light leading-relaxed">
                      {selectedHouse.description}
                    </p>
                  </div>

                  {/* Technical Spec sheet details of layout */}
                  <div className="mb-8">
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 mb-4">Spesifikasi Detail Bangunan</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      
                      <div className="bg-brand-beige/10 border border-brand-beige/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                        <span className="text-[10px] uppercase font-bold text-brand-teal mb-1">Kamar Tidur</span>
                        <span className="font-serif font-semibold text-lg text-brand-ink">{selectedHouse.beds} KT</span>
                        <span className="text-[9px] text-brand-ink/40 mt-1 uppercase">Springbed Master</span>
                      </div>

                      <div className="bg-brand-beige/10 border border-brand-beige/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                        <span className="text-[10px] uppercase font-bold text-brand-teal mb-1">Kamar Mandi</span>
                        <span className="font-serif font-semibold text-lg text-brand-ink">{selectedHouse.baths} KM</span>
                        <span className="text-[9px] text-brand-ink/40 mt-1 uppercase">Sanitary Toto</span>
                      </div>

                      <div className="bg-brand-beige/10 border border-brand-beige/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                        <span className="text-[10px] uppercase font-bold text-brand-teal mb-1">Bangunan (LB)</span>
                        <span className="font-serif font-semibold text-lg text-brand-ink">{selectedHouse.sqft} M²</span>
                        <span className="text-[9px] text-brand-ink/40 mt-1 uppercase">Sertifikat SHM</span>
                      </div>

                      <div className="bg-brand-beige/10 border border-brand-beige/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                        <span className="text-[10px] uppercase font-bold text-brand-teal mb-1">Tanah (LT)</span>
                        <span className="font-serif font-semibold text-lg text-brand-ink">{selectedHouse.landSize} M²</span>
                        <span className="text-[9px] text-brand-ink/40 mt-1 uppercase">Unit Hook Lebar</span>
                      </div>

                    </div>

                    {/* Secondary details list */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 bg-brand-beige/25 p-4 rounded-2xl border border-brand-beige text-[11px] text-brand-ink/70">
                      <div>🏢 <strong className="text-brand-ink uppercase text-[9px] tracking-wider ml-1">Jumlah Lantai:</strong> {selectedHouse.floors} Lantai</div>
                      <div>⚡ <strong className="text-brand-ink uppercase text-[9px] tracking-wider ml-1">Kapasitas Listrik:</strong> {selectedHouse.electricity}</div>
                      <div>🚗 <strong className="text-brand-ink uppercase text-[9px] tracking-wider ml-1">Kapasitas Garasi:</strong> {selectedHouse.garage}</div>
                    </div>
                  </div>

                  {/* Booking / Consultation quick schedule inside modal */}
                  <div className="bg-brand-beige/10 border border-brand-beige rounded-2xl p-6 relative overflow-hidden">
                    
                    {/* Success form simulation overlay */}
                    <AnimatePresence>
                      {successBooking && (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-brand-teal flex flex-col items-center justify-center p-6 text-center text-white z-10"
                        >
                          <ShieldCheck className="w-12 h-12 text-white mb-3" />
                          <h4 className="serif text-2xl font-light italic mb-2">Jadwal Terdaftar!</h4>
                          <p className="text-[10px] uppercase tracking-widest text-brand-paper/80 leading-relaxed font-bold max-w-xs mb-4">
                            Formulir kunjungan berhasil dikirim. Agen properti HomePath akan segera menghubungimu lewat nomor terdaftar!
                          </p>
                          <div className="text-[9px] px-3 py-1 bg-white/20 rounded-full font-mono">Redirecting WhatsApp...</div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-teal mb-1">Konsultasi / Jadwalkan Kunjungan</h4>
                    <p className="text-xs text-brand-ink/50 mb-4 uppercase tracking-tighter">Isi data di bawah untuk info survey unit privat.</p>
                    
                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <input 
                            type="text" 
                            required 
                            placeholder="Nama Lengkap Anda"
                            className="w-full bg-white border border-brand-beige rounded-xl py-3 px-4 text-xs outline-none focus:ring-1 focus:ring-brand-teal"
                          />
                        </div>
                        <div>
                          <input 
                            type="tel" 
                            required 
                            placeholder="No. WhatsApp Aktif"
                            className="w-full bg-white border border-brand-beige rounded-xl py-3 px-4 text-xs outline-none focus:ring-1 focus:ring-brand-teal"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          type="submit"
                          className="flex-1 bg-brand-teal text-white py-4 rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-brand-ink transition-colors flex items-center justify-center gap-2"
                        >
                          <Phone className="w-3.5 h-3.5" /> Hubungi Agen / Survey Unit
                        </button>
                        <a
                          href={`https://wa.me/6281298765432?text=Halo%20HomePath,%20saya%20tertarik%20dengan%20properti%20${encodeURIComponent(selectedHouse.title)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-brand-terracotta border border-brand-terracotta text-white hover:bg-brand-terracotta/90 py-4 px-6 rounded-xl text-[10px] uppercase tracking-widest font-bold text-center transition-colors flex items-center justify-center gap-2"
                        >
                          WhatsApp Langsung
                        </a>
                      </div>
                    </form>
                  </div>

                  {/* DP payment simulation */}
                  <div className="mt-6 bg-white border border-brand-beige rounded-2xl p-6 relative overflow-hidden">
                    <AnimatePresence>
                      {successDpPayment && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-brand-ink flex flex-col items-center justify-center p-6 text-center text-white z-10"
                        >
                          <ShieldCheck className="w-12 h-12 text-brand-teal mb-3" />
                          <h4 className="serif text-2xl font-light italic mb-2">DP Berhasil Dicatat!</h4>
                          <p className="text-[10px] uppercase tracking-widest text-brand-paper/80 leading-relaxed font-bold max-w-sm mb-4">
                            Pembayaran kartu untuk unit {selectedHouse.title} telah masuk ke simulasi pencatatan HomePath.
                          </p>
                          <div className="text-[10px] px-4 py-2 bg-white/10 rounded-full font-mono">
                            REF RK-{selectedHouse.id}{dpPercent}-2026
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center gap-2 mb-1">
                      <CreditCard className="w-4 h-4 text-brand-teal" />
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-teal">Pembayaran DP Unit</h4>
                    </div>
                    <p className="text-xs text-brand-ink/50 mb-5 uppercase tracking-tighter">
                      Pilih nominal DP dan lengkapi pembayaran kartu untuk mengamankan unit pilihan.
                    </p>

                    <form onSubmit={handleDpPaymentSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="bg-brand-paper border border-brand-beige rounded-xl p-4">
                          <span className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/40 block mb-1">Harga Unit</span>
                          <strong className="serif text-base md:text-lg leading-tight text-brand-ink break-words">{formatRupiahFromMillions(selectedHouse.priceRaw)}</strong>
                        </div>
                        <div className="bg-brand-paper border border-brand-beige rounded-xl p-4">
                          <span className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/40 block mb-1">DP Dipilih</span>
                          <strong className="serif text-lg text-brand-ink">{dpPercent}%</strong>
                        </div>
                        <div className="bg-brand-teal text-white rounded-xl p-4">
                          <span className="text-[9px] uppercase tracking-widest font-bold text-white/70 block mb-1">Total DP</span>
                          <strong className="serif text-base md:text-lg leading-tight break-words">{formatRupiahFromMillions((selectedHouse.priceRaw * dpPercent) / 100)}</strong>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 mb-2 block">
                          Pilihan DP
                        </label>
                        <div className="grid grid-cols-4 gap-2">
                          {[5, 10, 15, 20].map((percent) => (
                            <button
                              key={percent}
                              type="button"
                              onClick={() => setDpPercent(percent)}
                              className={`h-11 rounded-xl text-[10px] uppercase tracking-widest font-bold border transition-all flex items-center justify-center gap-1.5 ${
                                dpPercent === percent
                                  ? "bg-brand-teal text-white border-brand-teal"
                                  : "bg-white text-brand-ink/60 border-brand-beige hover:border-brand-teal"
                              }`}
                            >
                              {dpPercent === percent && <Check className="w-3 h-3" />}
                              {percent}%
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h5 className="text-sm font-bold text-brand-ink mb-3">Metode pembayaran</h5>
                        <button
                          type="button"
                          className="w-full sm:w-1/2 bg-white border-2 border-brand-beige shadow-sm rounded-2xl p-4 text-left flex flex-col gap-3 cursor-default"
                        >
                          <CreditCard className="w-6 h-6 text-brand-ink" />
                          <span className="text-sm font-bold text-brand-ink">Kartu</span>
                        </button>

                        <div className="mt-4 space-y-3">
                          <div className="relative">
                            <input
                              type="text"
                              required
                              inputMode="numeric"
                              maxLength={19}
                              placeholder="Nomor kartu"
                              className="w-full bg-brand-paper border border-brand-beige rounded-2xl h-16 pl-5 pr-32 text-sm font-semibold text-brand-ink outline-none focus:ring-1 focus:ring-brand-teal placeholder:text-brand-ink/45"
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1">
                              <span className="bg-blue-700 text-white text-[8px] font-bold px-1.5 py-1 rounded-sm">VISA</span>
                              <span className="bg-black text-white text-[8px] font-bold px-1.5 py-1 rounded-sm">MC</span>
                              <span className="bg-green-600 text-white text-[8px] font-bold px-1.5 py-1 rounded-sm">JCB</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              type="text"
                              required
                              inputMode="numeric"
                              maxLength={5}
                              placeholder="Tanggal kedaluwarsa"
                              className="w-full bg-brand-paper border border-brand-beige rounded-2xl h-16 px-5 text-sm font-semibold text-brand-ink outline-none focus:ring-1 focus:ring-brand-teal placeholder:text-brand-ink/45"
                            />
                            <div className="relative">
                              <input
                                type="text"
                                required
                                inputMode="numeric"
                                maxLength={4}
                                placeholder="Kode keamanan"
                                className="w-full bg-brand-paper border border-brand-beige rounded-2xl h-16 pl-5 pr-16 text-sm font-semibold text-brand-ink outline-none focus:ring-1 focus:ring-brand-teal placeholder:text-brand-ink/45"
                              />
                              <div className="absolute right-5 top-1/2 -translate-y-1/2 text-brand-ink/55 flex items-center">
                                <CreditCard className="w-7 h-7" />
                                <span className="-ml-4 mt-3 text-[8px] font-bold bg-brand-paper px-0.5">123</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-brand-ink text-white py-4 rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-brand-teal transition-colors flex items-center justify-center gap-2"
                      >
                        <FileText className="w-3.5 h-3.5" /> Bayar DP Sekarang
                      </button>
                    </form>
                  </div>

                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Land plot detail modal */}
      <AnimatePresence>
        {selectedPlot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-ink/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-brand-paper text-brand-ink w-full max-w-5xl rounded-[3rem] overflow-hidden shadow-2xl relative my-8"
            >
              <button
                onClick={() => setSelectedPlot(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-brand-ink hover:bg-brand-terracotta hover:text-white transition-colors border border-brand-beige shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="bg-brand-ink p-8 md:p-10 text-white">
                  <div className="mb-8">
                    <span className="inline-block px-4 py-1 bg-brand-teal text-white text-[9px] font-bold rounded-full mb-4 uppercase tracking-widest">
                      Site Plan Kapling
                    </span>
                    <h3 className="serif text-4xl md:text-5xl font-light mb-3">{selectedPlot.title}</h3>
                    <p className="text-white/55 text-sm flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-brand-teal" />
                      {selectedPlot.location}
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
                    <div className="grid grid-cols-4 gap-3 aspect-[4/3]">
                      {Array.from({ length: 16 }).map((_, cellIdx) => {
                        const selectedCell = selectedPlot.sitePlan.selected + (selectedPlot.sitePlan.selected >= 6 ? 1 : 0);
                        const parkCells = selectedPlot.sitePlan.parks.map((park) => park + (park >= 6 ? 1 : 0));
                        const isSelected = cellIdx === selectedCell;
                        const row = Math.floor(cellIdx / 4);
                        const col = cellIdx % 4;
                        const isRoad =
                          (selectedPlot.sitePlan.road === "top" && row === 0) ||
                          (selectedPlot.sitePlan.road === "right" && col === 3) ||
                          (selectedPlot.sitePlan.road === "bottom" && row === 3) ||
                          (selectedPlot.sitePlan.road === "left" && col === 0);
                        const isGreen = parkCells.includes(cellIdx);
                        return (
                          <div
                            key={cellIdx}
                            className={`rounded-xl border flex items-center justify-center text-[9px] uppercase tracking-widest font-bold ${
                              isSelected
                                ? "bg-brand-terracotta text-white border-brand-terracotta shadow-lg shadow-brand-terracotta/20"
                                : isRoad
                                  ? "bg-white/20 border-white/10 text-white/45"
                                  : isGreen
                                    ? "bg-brand-teal/45 border-brand-teal/50 text-white"
                                    : "bg-white/10 border-white/10 text-white/30"
                            }`}
                          >
                            {isSelected ? selectedPlot.block : isRoad ? "ROW" : isGreen ? "Taman" : ""}
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                        <span className="text-[8px] uppercase tracking-widest text-white/35 block mb-1">Lebar Muka</span>
                        <strong className="text-sm">{selectedPlot.frontage}</strong>
                      </div>
                      <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                        <span className="text-[8px] uppercase tracking-widest text-white/35 block mb-1">Dimensi</span>
                        <strong className="text-sm">{selectedPlot.dimensions}</strong>
                      </div>
                      <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                        <span className="text-[8px] uppercase tracking-widest text-white/35 block mb-1">Hadap</span>
                        <strong className="text-sm">{selectedPlot.direction}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 md:p-12 max-h-[85vh] overflow-y-auto">
                  <div className="border-b border-brand-beige pb-6 mb-8">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal block mb-3">
                      {selectedPlot.block} / {selectedPlot.status}
                    </span>
                    <h3 className="serif text-4xl text-brand-ink leading-none mb-3">Detail Kapling</h3>
                    <div className="flex items-center gap-4 flex-wrap">
                      <span className="text-brand-terracotta font-serif font-bold italic text-2xl">
                        Rp {selectedPlot.price}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/50 bg-brand-beige/50 px-3 py-1 rounded-full">
                        {selectedPlot.certificate}
                      </span>
                    </div>
                  </div>

                  <p className="text-brand-ink/65 text-sm font-light leading-relaxed mb-8">
                    {selectedPlot.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {[
                      ["Luas Tanah", `${selectedPlot.landSize} m2`],
                      ["Dimensi", selectedPlot.dimensions],
                      ["Lebar Jalan", selectedPlot.roadWidth],
                      ["Zona", selectedPlot.zone],
                    ].map(([label, value]) => (
                      <div key={label} className="bg-brand-beige/10 border border-brand-beige/40 rounded-2xl p-4">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/35 block mb-2">{label}</span>
                        <strong className="serif text-lg text-brand-ink">{value}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white border border-brand-beige rounded-2xl p-6 mb-6">
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-teal mb-4">Rekomendasi Layout</h4>
                    <div className="space-y-3">
                      {selectedPlot.recommendedUses.map((item) => (
                        <div key={item} className="flex items-center gap-3 text-xs font-bold text-brand-ink/70">
                          <span className="w-6 h-6 rounded-full bg-brand-teal/10 flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 text-brand-teal" />
                          </span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={`https://wa.me/6281298765432?text=Halo%20HomePath,%20saya%20tertarik%20dengan%20kapling%20${encodeURIComponent(selectedPlot.title)}%20${encodeURIComponent(selectedPlot.block)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 bg-brand-teal text-white py-4 rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-brand-ink transition-colors flex items-center justify-center gap-2"
                    >
                      <Phone className="w-3.5 h-3.5" /> Hubungi Agen Kapling
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedPlot(null)}
                      className="bg-white border border-brand-beige text-brand-ink/70 py-4 px-6 rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-brand-beige/20 transition-colors"
                    >
                      Lihat Kapling Lain
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
