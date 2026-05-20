import { Home, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-ink text-brand-paper py-20 border-t border-brand-paper/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-teal rounded-full flex items-center justify-center">
                <Home className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-serif font-bold tracking-tight text-brand-paper uppercase">
                Rumah<span className="text-brand-teal">Kita</span>
              </span>
            </div>
            <p className="text-brand-paper/40 text-[10px] uppercase font-bold tracking-widest leading-relaxed max-w-xs">
              Membangun hunian masa depan yang mengedepankan kualitas, estetika, dan keberlanjutan. 
              Rumah impian Anda dimulai di sini.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-brand-paper/10 flex items-center justify-center hover:border-brand-teal hover:text-brand-teal transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-paper/10 flex items-center justify-center hover:border-brand-teal hover:text-brand-teal transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-brand-teal">Navigasi</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-xs text-brand-paper/50 hover:text-brand-teal transition-colors uppercase tracking-widest font-semibold">Tentang Kami</a></li>
              <li><a href="#units" className="text-xs text-brand-paper/50 hover:text-brand-teal transition-colors uppercase tracking-widest font-semibold">Pilihan Unit</a></li>
              <li><a href="#facilities" className="text-xs text-brand-paper/50 hover:text-brand-teal transition-colors uppercase tracking-widest font-semibold">Fasilitas</a></li>
              <li><a href="#" className="text-xs text-brand-paper/50 hover:text-brand-teal transition-colors uppercase tracking-widest font-semibold">Blog & Artikel</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-brand-teal">Kontak</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <MapPin className="w-4 h-4 text-brand-terracotta shrink-0" />
                <span className="text-[10px] text-brand-paper/50 leading-relaxed font-bold uppercase tracking-widest">
                  Jl. Lavender Utama No. 88, Cibubur, Jakarta Timur
                </span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone className="w-4 h-4 text-brand-terracotta shrink-0" />
                <span className="text-[10px] text-brand-paper/50 font-bold uppercase tracking-widest">
                  +62 812 9876 5432
                </span>
              </li>
              <li className="flex gap-4 items-center">
                <Mail className="w-4 h-4 text-brand-terracotta shrink-0" />
                <span className="text-[10px] text-brand-paper/50 font-bold uppercase tracking-widest">
                  info@HomePath.com
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-brand-teal">Exclusive Info</h4>
            <p className="text-[10px] text-brand-paper/30 mb-6 uppercase tracking-[0.2em]">Dapatkan promo virtual tour khusus</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Anda"
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-xs text-brand-paper focus:ring-1 focus:ring-brand-teal outline-none"
              />
              <button className="absolute right-2 top-2 bg-brand-teal text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Daftar
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-paper/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-brand-paper/20 uppercase tracking-widest italic font-bold">
            © 2026 HomePath Properties. Crafting Modern Sanctuaries.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] text-brand-paper/20 uppercase tracking-widest hover:text-brand-paper font-bold">Privacy Policy</a>
            <a href="#" className="text-[10px] text-brand-paper/20 uppercase tracking-widest hover:text-brand-paper font-bold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
