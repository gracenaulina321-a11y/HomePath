/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Listing from "./components/Listing";
import Footer from "./components/Footer";
import AIChat from "./components/AIChat";
import Login from "./components/Login";
import KatalogLengkap from "./components/KatalogLengkap";
import Booking from "./components/Booking";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Shield, Wallet, Globe, X, Phone, Compass, 
  Download, CheckCircle2, MessageSquare, ArrowRight, Play 
} from "lucide-react";

const BROCHURE_URL = "/HomePath_E-Brochure_2026.html";
const HOUSE_EXTERIOR_IMAGE = "/brochure-assets/house-exterior.png";
const LIVING_ROOM_IMAGE = "/brochure-assets/living-room.png";
const KITCHEN_IMAGE = "/brochure-assets/kitchen.png";
const GARDEN_PLAYGROUND_IMAGE = "/brochure-assets/garden-playground.png";
type AppView = "home" | "catalog" | "booking";
type UnitTransactionStatus = "booked" | "soldOut";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem("homepathSession") === "true";
    } catch {
      return false;
    }
  });
  const [currentView, setCurrentView] = useState<AppView>("home");
  const [selectedHouseId, setSelectedHouseId] = useState<number | null>(null);
  const [bookingUnitIds, setBookingUnitIds] = useState<number[]>([]);
  const [unitTransactionStatus, setUnitTransactionStatus] = useState<Record<number, UnitTransactionStatus>>({});

  // Modal Interactive States
  const [showConsultModal, setShowConsultModal] = useState(false);
  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const [showVirtualTourModal, setShowVirtualTourModal] = useState(false);

  // Brochure Download Simulation Progress
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadFinished, setDownloadFinished] = useState(false);

  // Consultation Form Inputs
  const [consultName, setConsultName] = useState("");
  const [consultPhone, setConsultPhone] = useState("");
  const [consultType, setConsultType] = useState("Tipe Lavanya");
  const [consultSuccess, setConsultSuccess] = useState(false);

  // Virtual Tour Slides for neighborhood map trigger
  const [activeTourIndex, setActiveTourIndex] = useState(0);
  const [clusterHotspotMessage, setClusterHotspotMessage] = useState<string | null>(null);

  useEffect(() => {
    setClusterHotspotMessage(null);
  }, [activeTourIndex]);

  const handleClusterHotspotClick = (type: "blue" | "red") => {
    if (activeTourIndex === 0) {
      if (type === "blue") {
        setClusterHotspotMessage("🛡️ Portal Keamanan Terpadu 24 jam dengan Smart Card Access IoT.");
      } else {
        setClusterHotspotMessage("🚪 Melangkah masuk mengecek keasrian interior Ruang Utama...");
        setTimeout(() => {
          setActiveTourIndex(1);
        }, 1200);
      }
    } else if (activeTourIndex === 1) {
      if (type === "blue") {
        setClusterHotspotMessage("🌬️ Jendela panel ganda memaksimalkan sirkulasi udara sejuk bebas pengap.");
      } else {
        setClusterHotspotMessage("🍳 Mengintip area Dapur Bersih & Ruang Sajian Kitchen...");
        setTimeout(() => {
          setActiveTourIndex(2);
        }, 1200);
      }
    } else if (activeTourIndex === 2) {
      if (type === "blue") {
        setClusterHotspotMessage("🍽️ Kitchen set minimalis dengan kompor tanam induksi modern gratis.");
      } else {
        setClusterHotspotMessage("🛌 Berpindah menengok kenyamanan Kamar Tidur Utama Master Suite...");
        setTimeout(() => {
          setActiveTourIndex(3);
        }, 1200);
      }
    } else if (activeTourIndex === 3) {
      if (type === "blue") {
        setClusterHotspotMessage("💅 Kamar Utama super luas dengan jendela panorama beralas parket kayu hangat.");
      } else {
        setClusterHotspotMessage("🌿 Melangkah keluar melihat asrinya Taman belakang & Playground...");
        setTimeout(() => {
          setActiveTourIndex(4);
        }, 1200);
      }
    } else if (activeTourIndex === 4) {
      if (type === "blue") {
        setClusterHotspotMessage("🛝 Arena bermain asri beralas rumput sintetis higienis & ramah balita.");
      } else {
        setClusterHotspotMessage("🏞️ Memutar jalan kembali ke Gerbang Utama Cluster...");
        setTimeout(() => {
          setActiveTourIndex(0);
        }, 1200);
      }
    }
  };

  const tourLocations = [
    { 
      name: "Golden Boulevard Gateway", 
      desc: "Gerbang masuk utama megah bertema asri modern dilengkapi RFID gate, panel surya hijau, dan pos penjagaan terpadu 24 jam.", 
      img: HOUSE_EXTERIOR_IMAGE,
      specs: ["Lebar Jalan: Row 16 Meter", "Sistem Keamanan: RFID Multi-Gate", "Pencahayaan: Panel Surya Mandiri"]
    },
    { 
      name: "Living Area & Family Hub", 
      desc: "Konsep open-floor plan istimewa berpencahayaan alami maksimal, dibingkai plafon tinggi 5.5 meter demi hantaran hawa harian sejuk.", 
      img: LIVING_ROOM_IMAGE,
      specs: ["Plafon Tinggi: 5.5 Meter", "Lantai: Homogeneous Tile 80x80", "Dinding: Aksen Wood-Slat Modern"]
    },
    { 
      name: "Creative Kitchen & Dining Workspace", 
      desc: "Dapur bersih bergaya Skandinavia yang berpadu serasi dengan fungsionalitas mini-bar dan ruang santap keluarga intim.", 
      img: KITCHEN_IMAGE,
      specs: ["Material Meja: Solid Granite Counter", "Kabinet: Soft-Close Minimalis", "Fitur: Built-in Induction Cooker"]
    },
    { 
      name: "Sanctuary Master Suite Bedroom", 
      desc: "Rancangan kamar tidur utama super hangat berlapis parket kayu solid pilihan, menghadap pemandangan kolam relaksasi santai.", 
      img: LIVING_ROOM_IMAGE,
      specs: ["Lantai: Parquet Jati Pilihan", "Ukuran Kamar: Master King-Size", "Konektivitas: Smart AC & Ambient Light"]
    },
    { 
      name: "Private Backyard Garden & Playground", 
      desc: "Halaman belakang asri nan luas beratap kasa penyejuk, didedikasikan untuk ruang kreatif putra-putri bermain bebas kendaraan.", 
      img: GARDEN_PLAYGROUND_IMAGE,
      specs: ["Fasilitas: Arena Bermain Balita", "Eco-Drainage Floor System", "Teras: Decking Kayu Bengkirai"]
    },
  ];

  // Facilities Keunggulan
  const facilities = [
    { icon: Shield, title: "Keamanan 24/7", desc: "Sistem keamanan berlapis dengan CCTV dan patroli rutin terpadu." },
    { icon: Sparkles, title: "Smart Home", desc: "Integrasi teknologi pintar untuk kenyamanan hidup abad modern." },
    { icon: Wallet, title: "Cicilan Ringan", desc: "Bekerjasama dengan bank utama tanah air untuk kemudahan KPR." },
    { icon: Globe, title: "Lokasi Strategis", desc: "Akses mudah ke pusat niaga, stasiun komuter, dan sarana medis." },
  ];

  // Simulate brochure preparation progress before showing the actual brochure file.
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (showBrochureModal && !downloadFinished) {
      interval = setInterval(() => {
        setDownloadProgress((prev) => {
          const nextProgress = Math.min(prev + 10, 100);

          if (nextProgress === 100) {
            setDownloadFinished(true);
          }

          return nextProgress;
        });
      }, 200);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [showBrochureModal, downloadFinished]);

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultSuccess(true);
    
    // Simulate opening WhatsApp link after 2s
    setTimeout(() => {
      const msg = `Halo Agen HomePath, saya ${consultName} tertarik untuk berkonsultasi mengenai unit ${consultType}. Hubungi saya di ${consultPhone}.`;
      const waUrl = `https://wa.me/6281298765432?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, "_blank");
      
      // Reset state and close
      setConsultSuccess(false);
      setShowConsultModal(false);
      setConsultName("");
      setConsultPhone("");
    }, 2000);
  };

  const handleCardSelect = (houseId: number) => {
    setSelectedHouseId(houseId);
    setCurrentView("catalog");
    // Scroll to the top of the viewport
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTriggerVirtualTour = () => {
    setActiveTourIndex(0);
    setShowVirtualTourModal(true);
  };

  const startDownloadBrochure = () => {
    setDownloadProgress(0);
    setDownloadFinished(false);
    setShowBrochureModal(true);
  };

  const closeBrochureModal = () => {
    setShowBrochureModal(false);
    setDownloadProgress(0);
    setDownloadFinished(false);
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => {
      localStorage.setItem("homepathSession", "true");
      setIsAuthenticated(true);
    }} />;
  }

  return (
    <main className="selection:bg-brand-teal selection:text-brand-paper bg-brand-paper min-h-screen">
      
      {/* Navigation */}
      <Navbar 
        currentView={currentView} 
        onViewChange={(v) => {
          setCurrentView(v);
          if (v !== "catalog") {
            setSelectedHouseId(null);
          }
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onLogout={() => {
          localStorage.removeItem("homepathSession");
          setIsAuthenticated(false);
          setCurrentView("home");
          setSelectedHouseId(null);
        }}
      />

      {/* Main Content Sections switcher with smooth transitions */}
      <AnimatePresence mode="wait">
        {currentView === "home" ? (
          <motion.div
            key="home-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {/* Hero Section */}
            <Hero 
              onViewChange={setCurrentView} 
              onOpenVirtualTour={handleTriggerVirtualTour} 
            />

            {/* Highlight Keunggulan Facilities */}
            <section id="facilities" className="py-24 bg-brand-paper border-b border-brand-beige">
              <div className="container mx-auto px-6">
                <div className="text-center max-w-xl mx-auto mb-16">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-teal block mb-2">Nilai Tambah Kami</span>
                  <h3 className="serif text-3xl md:text-5xl text-brand-ink leading-tight font-light">
                    Kenyamanan Utama di Setiap <span className="italic text-brand-terracotta">Sudut Kavling</span>
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                  {facilities.map((fact, idx) => (
                    <motion.div
                      key={fact.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className="flex flex-col items-center text-center group"
                    >
                      <div className="w-16 h-16 rounded-full bg-brand-beige/50 flex items-center justify-center mb-6 group-hover:bg-brand-teal transition-colors duration-500 border border-brand-beige">
                        <fact.icon className="w-7 h-7 text-brand-teal group-hover:text-brand-paper transition-colors duration-500" />
                      </div>
                      <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-brand-ink mb-3">{fact.title}</h4>
                      <p className="text-xs text-brand-ink/50 leading-relaxed font-light">{fact.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Preview Unit Terlaris */}
            <Listing 
              onViewCatalog={() => {
                setSelectedHouseId(null);
                setCurrentView("catalog");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }} 
              onSelectHouse={handleCardSelect}
            />

            {/* About Section / Mission */}
            <section id="about" className="py-32 bg-brand-ink overflow-hidden relative">
              <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="relative">
                  <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative z-10"
                  >
                    <img 
                      src={LIVING_ROOM_IMAGE} 
                      alt="Interior" 
                      className="rounded-[3rem] w-full aspect-video object-cover shadow-2xl"
                    />
                    <div className="absolute -bottom-10 -right-10 hidden md:block">
                      <img 
                        src={KITCHEN_IMAGE} 
                        alt="Kitchen" 
                        className="rounded-[2rem] w-64 aspect-square object-cover border-[12px] border-brand-ink shadow-2xl"
                      />
                    </div>
                  </motion.div>
                </div>
                <div className="text-brand-paper">
                  <span className="inline-block px-4 py-1 bg-brand-teal/80 border border-white/10 text-white text-[10px] font-bold rounded-full mb-8 uppercase tracking-widest">Kualitas Tanpa Kompromi</span>
                  <h2 className="serif text-4xl md:text-6xl font-light mb-8 leading-[1.1]">
                    Lebih dari Sekadar <br />
                    <span className="italic text-brand-terracotta">Hunian Biasa</span>
                  </h2>
                  <p className="text-brand-paper/60 text-lg mb-10 leading-relaxed font-light">
                    Kami percaya bahwa sebuah rumah adalah kanvas bagi kenangan indah keluarga Anda. 
                    Oleh karena itu, setiap sudut dirancang dengan presisi, menggunakan material berkualitas 
                    untuk memastikan kenyamanan dan ketahanan lintas generasi.
                  </p>
                  <div className="grid grid-cols-2 gap-8 mb-12 border-t border-brand-paper/10 pt-12">
                    <div>
                      <h5 className="text-4xl font-serif font-bold text-brand-terracotta italic">12+</h5>
                      <p className="text-[10px] uppercase tracking-widest text-brand-paper/40 font-bold">Lokasi Strategis</p>
                    </div>
                    <div>
                      <h5 className="text-4xl font-serif font-bold text-brand-teal italic">0%</h5>
                      <p className="text-[10px] uppercase tracking-widest text-brand-paper/40 font-bold">Bunga Cicilan 1Th</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedHouseId(null);
                      setCurrentView("catalog");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="bg-brand-teal text-white px-8 py-4 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-brand-teal/85 transition-all shadow-xl shadow-brand-teal/10 cursor-pointer"
                  >
                    Pelajari Katalog HomePath
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Contact Hubungi Kami Cepat Section */}
            <section id="contact" className="py-32 bg-brand-paper">
              <div className="container mx-auto px-6">
                <div className="bg-brand-beige/30 rounded-[4rem] p-12 md:p-24 overflow-hidden relative border border-brand-beige flex items-center justify-center text-center">
                  <div className="max-w-2xl relative z-10">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-teal mb-3 block">Layanan Konsultasi Pilihan</span>
                    <h2 className="serif text-5xl md:text-7xl font-light mb-8 leading-tight text-brand-ink">
                      Mulai Langkah Menuju <span className="italic text-brand-terracotta">Kebahagiaan</span>
                    </h2>
                    <p className="text-brand-ink/60 text-sm md:text-lg mb-12 leading-relaxed font-light">
                      Dapatkan penawaran bunga menarik, bebas biaya Notaris, BPHTB & AJB khusus untuk jadwalkan survei privat hari ini.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button 
                        onClick={() => setShowConsultModal(true)}
                        className="bg-brand-teal text-white px-12 py-5 rounded-full text-xs uppercase tracking-widest font-bold hover:scale-105 transition-transform shadow-2xl shadow-brand-teal/20 cursor-pointer flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4" /> Konsultasi Gratis
                      </button>
                      <button 
                        onClick={startDownloadBrochure}
                        className="bg-white border border-brand-beige text-brand-ink/80 px-12 py-5 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-brand-beige/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Download className="w-4 h-4" /> Unduh Brosur
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        ) : currentView === "booking" ? (
          <motion.div
            key="booking-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <Booking
              bookingUnitIds={bookingUnitIds}
              onBookingUnitIdsChange={setBookingUnitIds}
              unitTransactionStatus={unitTransactionStatus}
              onUnitTransactionStatusChange={setUnitTransactionStatus}
              onBack={() => {
                setCurrentView("catalog");
                setSelectedHouseId(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="catalog-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {/* Catalog Page */}
            <KatalogLengkap 
              onUnitBooked={(houseId) => {
                setBookingUnitIds((currentIds) => (
                  currentIds.includes(houseId) ? currentIds : [...currentIds, houseId]
                ));
              }}
              unitTransactionStatus={unitTransactionStatus}
              onUnitTransactionStatusChange={setUnitTransactionStatus}
              onOpenBooking={() => {
                setCurrentView("booking");
                setSelectedHouseId(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onBack={() => {
                setCurrentView("home");
                setSelectedHouseId(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }} 
              preselectedHouseId={selectedHouseId}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
      <AIChat />

      {/* --- REUSABLE INTERACTIVE MODALS --- */}

      {/* 1. General Virtual Tour Cluster Modal */}
      <AnimatePresence>
        {showVirtualTourModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-ink/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-brand-ink text-white w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl relative border border-white/10"
            >
              <button 
                onClick={() => setShowVirtualTourModal(false)}
                className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-terracotta hover:text-white transition-colors border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col md:flex-row h-[75vh] md:h-[600px]">
                
                {/* Visual Viewport with Compass HUD */}
                <div className="flex-1 bg-black relative overflow-hidden flex items-center justify-center">
                  <motion.img 
                    key={activeTourIndex}
                    initial={{ opacity: 0, scale: 1.15 }}
                    animate={{ opacity: 1, scale: 1.05 }}
                    transition={{ duration: 1.2 }}
                    src={tourLocations[activeTourIndex].img} 
                    alt="Scenic Cluster Tour" 
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* HUD Compass Overlay */}
                  <div className="absolute top-6 left-6 bg-brand-ink/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                    <Compass className="w-4 h-4 text-brand-terracotta animate-spin" style={{ animationDuration: '6s' }} />
                    <span className="text-[10px] font-mono text-white tracking-widest uppercase">Golden Cluster Master Plan Tour</span>
                  </div>

                  {/* Hotspots Indicator */}
                  <button 
                    onClick={() => handleClusterHotspotClick("blue")}
                    title="Klik informasi area"
                    className="absolute bottom-1/3 right-1/3 w-12 h-12 rounded-full border-4 border-white/30 bg-brand-teal/80 flex items-center justify-center animate-pulse cursor-pointer hover:bg-brand-teal hover:scale-110 active:scale-95 transition-all outline-none"
                  >
                    <Compass className="w-5 h-5 text-white" />
                  </button>

                  <button 
                    onClick={() => handleClusterHotspotClick("red")}
                    title="Klik navigasi cluster"
                    className="absolute top-1/3 left-1/4 w-12 h-12 rounded-full border-4 border-white/30 bg-brand-terracotta/80 flex items-center justify-center animate-pulse cursor-pointer hover:bg-brand-terracotta hover:scale-110 active:scale-95 transition-all outline-none"
                  >
                    <Compass className="w-5 h-5 text-white animate-spin" style={{ animationDuration: "6s" }} />
                  </button>

                  {/* Hotspot details overlay */}
                  <AnimatePresence>
                    {clusterHotspotMessage && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute top-24 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md text-brand-ink px-6 py-4 rounded-3xl shadow-xl border border-brand-beige text-xs font-sans font-medium flex items-center justify-center gap-3.5 max-w-xs text-center z-20"
                      >
                        <Sparkles className="w-5 h-5 text-brand-teal shrink-0 animate-bounce" />
                        <span>{clusterHotspotMessage}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Active Slide description card */}
                  <div className="absolute bottom-6 left-6 right-6 bg-brand-ink/90 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                    <h4 className="serif italic text-[10px] uppercase font-bold tracking-widest text-brand-teal mb-1">Kawasan Satelit HomePath</h4>
                    <h3 className="serif text-xl font-light text-white mb-2">{tourLocations[activeTourIndex].name}</h3>
                    <p className="text-white/70 text-xs font-light">{tourLocations[activeTourIndex].desc}</p>
                  </div>
                </div>

                {/* Right Side Links & Locations Navigation Sidebar */}
                <div className="w-full md:w-80 bg-brand-ink border-t md:border-t-0 md:border-l border-white/10 p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="serif text-3xl text-white font-light mb-3">Peta Survey <span className="italic text-brand-terracotta">Cluster</span></h3>
                    <p className="text-white/40 text-xs leading-relaxed font-light mb-6">Pilih salah satu ikon lokasi di bawah untuk melompat ke area klaster survey privat kami secara digital.</p>
                    
                    <div className="space-y-3">
                      {tourLocations.map((loc, idx) => (
                        <button
                          key={loc.name}
                          onClick={() => setActiveTourIndex(idx)}
                          className={`w-full text-left p-4 rounded-2xl border text-xs font-sans transition-all flex flex-col gap-1 cursor-pointer ${
                            activeTourIndex === idx
                              ? "bg-brand-teal border-brand-teal text-white shadow-lg"
                              : "bg-white/5 border-white/10 text-brand-paper/60 hover:bg-white/10"
                          }`}
                        >
                          <span className="font-bold tracking-wider uppercase text-[9px] text-brand-terracotta">Lokasi {idx + 1}</span>
                          <span className="font-serif text-sm font-light">{loc.name}</span>
                        </button>
                      ))}
                    </div>

                    {/* Room Specifications Card */}
                    <div className="mt-6 bg-white/5 border border-white/10 rounded-2xl p-4">
                      <h4 className="font-serif italic text-[10px] text-brand-teal mb-3 font-bold uppercase tracking-widest flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-brand-teal animate-pulse" />
                        Spesifikasi Khusus Layout
                      </h4>
                      <ul className="space-y-2">
                        {tourLocations[activeTourIndex]?.specs?.map((spec, sIdx) => (
                          <li key={sIdx} className="flex items-center gap-2 text-white/70 text-[10px] font-sans font-light tracking-wide">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-terracotta shrink-0 animate-pulse" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <button 
                      onClick={() => {
                        setShowVirtualTourModal(false);
                        setSelectedHouseId(1); // Pre-select first house
                        setCurrentView("catalog");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="w-full bg-brand-terracotta text-white py-4 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-brand-terracotta/95 transition-all text-center flex items-center justify-center gap-2"
                    >
                      Hubungi Agen Unit <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Quick Consultation modal */}
      <AnimatePresence>
        {showConsultModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-ink/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-brand-paper text-brand-ink p-8 md:p-12 rounded-[3rem] w-full max-w-md shadow-2xl relative border border-brand-beige"
            >
              <button 
                onClick={() => setShowConsultModal(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-brand-beige/80 flex items-center justify-center text-brand-ink/40 hover:text-brand-terracotta hover:border-brand-terracotta transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-8">
                <span className="inline-block px-3 py-1 bg-brand-beige text-brand-teal text-[9px] font-bold rounded-full mb-3 uppercase tracking-widest">
                  WhatsApp Direct Support
                </span>
                <h3 className="serif text-3xl font-light text-brand-ink">Konsultasi <span className="italic text-brand-terracotta">Gratis</span></h3>
                <p className="text-brand-ink/40 text-xs uppercase font-bold tracking-widest mt-1">Kami akan mengarahkan pesan langsung ke kami</p>
              </div>

              {consultSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-brand-teal text-white p-8 rounded-3xl text-center flex flex-col items-center justify-center shadow-xl"
                >
                  <CheckCircle2 className="w-12 h-12 text-white mb-3" />
                  <h4 className="serif text-2xl font-light italic mb-1">Membuka WhatsApp...</h4>
                  <p className="text-xs text-brand-paper/85 font-sans leading-relaxed">
                    Sedang mengarahkan obrolan Anda ke Agen HomePath untuk kelayakan BI Checking & KPR. Mohon tunggu sejenak.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleConsultSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 ml-2">Nama Lengkap Anda</label>
                    <input 
                      type="text"
                      required
                      value={consultName}
                      onChange={(e) => setConsultName(e.target.value)}
                      placeholder="Contoh: Ahmad Hidayat"
                      className="w-full bg-white border border-brand-beige rounded-full py-4 px-6 text-xs outline-none focus:ring-1 focus:ring-brand-teal"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 ml-2">No. WhatsApp Aktif</label>
                    <input 
                      type="tel"
                      required
                      value={consultPhone}
                      onChange={(e) => setConsultPhone(e.target.value)}
                      placeholder="Contoh: 0812XXXXXXXX"
                      className="w-full bg-white border border-brand-beige rounded-full py-4 px-6 text-xs outline-none focus:ring-1 focus:ring-brand-teal"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 ml-2">Tipe Rumah yang Diminati</label>
                    <select 
                      value={consultType}
                      onChange={(e) => setConsultType(e.target.value)}
                      className="w-full bg-white border border-brand-beige rounded-full py-4 px-6 text-xs outline-none focus:ring-1 focus:ring-brand-teal appearance-none cursor-pointer text-brand-ink"
                    >
                      <option value="Tipe Lavanya">Tipe Lavanya (Rp 750 Juta)</option>
                      <option value="Tipe Emerald">Tipe Emerald (Rp 1.2 Milyar)</option>
                      <option value="Tipe Serenity">Tipe Serenity (Rp 980 Juta)</option>
                      <option value="Tipe Lainnya">Tipe Pilihan Lainnya</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-teal text-white py-5 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-brand-ink transition-colors shadow-xl shadow-brand-teal/10 flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" /> Hubungi Sekarang via WA
                  </button>
                </form>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Brochure Download Simulator progress modal */}
      <AnimatePresence>
        {showBrochureModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-ink/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-brand-paper p-8 md:p-12 rounded-[3rem] w-full max-w-sm text-center border border-brand-beige shadow-2xl relative"
            >
              {/* Manual Close if stuck */}
              <button 
                onClick={closeBrochureModal}
                className="absolute top-6 right-6 text-brand-ink/30 hover:text-brand-terracotta"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 bg-brand-terracotta/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Download className="w-6 h-6 text-brand-terracotta animate-bounce" />
              </div>

              <h3 className="serif text-3xl font-light text-brand-ink mb-2">Mengunduh <span className="italic text-brand-terracotta">Brosur</span></h3>
              <p className="text-[10px] uppercase font-bold tracking-widest text-brand-ink/40 mb-6">HomePath_E-Brochure_2026.html</p>

              {downloadFinished ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-brand-teal flex flex-col items-center gap-4 py-4"
                >
                  <CheckCircle2 className="w-10 h-10" />
                  <span className="font-serif font-bold italic text-lg text-brand-ink">Berhasil Terunduh!</span>
                  <span className="text-[10px] uppercase tracking-wide font-bold text-brand-teal/70">Brosur digital siap dibuka</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full pt-2">
                    <a
                      href={BROCHURE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-brand-teal text-white px-5 py-4 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-brand-ink transition-colors flex items-center justify-center gap-2"
                    >
                      <Play className="w-3.5 h-3.5" /> Buka Brosur
                    </a>
                    <a
                      href={BROCHURE_URL}
                      download="HomePath_E-Brochure_2026.html"
                      className="bg-white border border-brand-beige text-brand-ink/80 px-5 py-4 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-brand-beige/20 transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-3.5 h-3.5" /> Unduh File
                    </a>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {/* Progress tracker bar animation */}
                  <div className="w-full bg-brand-beige h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-brand-teal h-full transition-all duration-300"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-brand-ink/50 block font-bold">{downloadProgress}% terunduh</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
