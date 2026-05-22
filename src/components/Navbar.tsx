import { useState, useEffect } from "react";
import { Menu, X, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import homePathLogo from "../assets/images/homepath-logo-mark.png";

type AppView = "home" | "catalog" | "booking";

interface NavbarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  onLogout?: () => void;
}

export default function Navbar({ currentView, onViewChange, onLogout }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Beranda");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", view: "home" as const, href: "#hero" },
    { name: "Katalog", view: "catalog" as const, href: "#units" },
    { name: "Booking", view: "booking" as const, href: "#booking" },
    { name: "Fasilitas", view: "home" as const, href: "#facilities" },
    { name: "Tentang Kami", view: "home" as const, href: "#about" },
  ];

  useEffect(() => {
    if (currentView === "catalog") {
      setActiveLink("Katalog");
    } else if (currentView === "booking") {
      setActiveLink("Booking");
    }
  }, [currentView]);

  const handleLinkClick = (link: typeof navLinks[0]) => {
    setIsMobileMenuOpen(false);
    setActiveLink(link.name);
    onViewChange(link.view);
    setTimeout(() => {
      const el = document.querySelector(link.href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, currentView === link.view ? 100 : 350);
  };

  const handleLogoClick = () => {
    setActiveLink("Beranda");
    onViewChange("home");
    setTimeout(() => {
      const el = document.querySelector("#hero");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, currentView === "home" ? 100 : 350);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || currentView !== "home" ? "bg-brand-paper/95 backdrop-blur-md shadow-sm py-4 border-b border-brand-beige" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={handleLogoClick}
        >
          <img
            src={homePathLogo}
            alt="HomePath"
            className="h-12 w-12 object-contain transition-transform group-hover:scale-105"
          />
          <span className="text-xl font-serif font-bold tracking-tight text-brand-ink uppercase">
            Home<span className="text-brand-teal">Path</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link)}
              className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer ${
                activeLink === link.name
                  ? "text-brand-teal font-extrabold"
                  : "text-brand-ink/60 hover:text-brand-teal"
              }`}
            >
              {link.name}
            </button>
          ))}
          
          <button 
            onClick={() => handleLinkClick({ name: "Konsultasi", view: "home", href: "#contact" })}
            className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold shadow-lg transition-all cursor-pointer ${
              activeLink === "Konsultasi"
                ? "bg-brand-ink text-white shadow-brand-ink/10"
                : "bg-brand-teal text-white shadow-brand-teal/20 hover:bg-brand-ink"
            }`}
          >
            Konsultasi
          </button>

          {onLogout && (
            <button
              title="Keluar / Logout"
              onClick={onLogout}
              className="p-2 border border-brand-beige rounded-full text-brand-ink/40 hover:text-brand-terracotta hover:border-brand-terracotta transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          {onLogout && (
            <button
              onClick={onLogout}
              className="p-2 border border-brand-beige rounded-full text-brand-ink/40 hover:text-brand-terracotta transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
          <button
            className="text-brand-ink"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-paper shadow-xl md:hidden py-8 px-6 flex flex-col gap-6 items-center border-b border-brand-beige"
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link)}
                className={`text-xs uppercase tracking-widest font-semibold transition-colors ${
                  activeLink === link.name
                    ? "text-brand-teal font-extrabold"
                    : "text-brand-ink/70 hover:text-brand-teal"
                }`}
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => handleLinkClick({ name: "Konsultasi", view: "home", href: "#contact" })}
              className={`w-full px-6 py-4 rounded-full text-xs uppercase tracking-widest font-bold ${
                activeLink === "Konsultasi" ? "bg-brand-ink text-white" : "bg-brand-teal text-white"
              }`}
            >
              Konsultasi Gratis
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
