import { useState, FormEvent, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Mail, ArrowRight, Sparkles, User, ArrowLeft, CheckCircle2 } from "lucide-react";

interface LoginProps {
  onLogin: () => void;
}

type StoredUser = {
  name?: string;
  email: string;
  password: string;
};

const DEMO_USERS: StoredUser[] = [
  { name: "Demo HomePath", email: "user@gmail.com", password: "password123" },
];

const normalizeEmail = (value: string) => value.trim().toLowerCase();

const getStoredUsers = (): StoredUser[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    localStorage.removeItem("registeredUsers");
    return [];
  }
};

export default function Login({ onLogin }: LoginProps) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  // Load remembered credentials on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("rememberedUser");
      if (saved) {
        const { email: savedEmail, password: savedPassword } = JSON.parse(saved);
        setEmail(savedEmail);
        setPassword(savedPassword);
        setRememberMe(true);
      }
    } catch {
      localStorage.removeItem("rememberedUser");
    }
  }, []);

  const [showResetSuccess, setShowResetSuccess] = useState(false);

  const handleForgotPassword = () => {
    if (!email) {
      setError("Silahkan masukkan alamat email Anda terlebih dahulu.");
      return;
    }
    if (!email.includes("@")) {
      setError("Alamat email tidak valid.");
      return;
    }
    
    setError("");
    setShowResetSuccess(true);
    
    // Auto hide notification
    setTimeout(() => {
      setShowResetSuccess(false);
    }, 5000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail.includes("@")) {
      setError("Alamat email tidak valid (harus mengandung '@').");
      return;
    }

    if (isRegisterMode) {
      if (password.length < 8) {
        setError("Kata sandi harus minimal 8 karakter.");
        return;
      }
      if (name && email && password) {
        // Mock save registered user
        const users = getStoredUsers();
        const existingUser = users.find((u) => normalizeEmail(u.email) === normalizedEmail);
        if (existingUser) {
          setError("Email sudah terdaftar.");
          return;
        }
        users.push({ name, email: normalizedEmail, password });
        localStorage.setItem("registeredUsers", JSON.stringify(users));
        setEmail(normalizedEmail);
        setShowSuccess(true);
      }
    } else {
      if (email && password) {
        // Validate against the demo account plus users registered on this domain.
        const users = [...DEMO_USERS, ...getStoredUsers()];
        const user = users.find((u) => normalizeEmail(u.email) === normalizedEmail && u.password === password);

        if (user) {
          if (rememberMe) {
            localStorage.setItem("rememberedUser", JSON.stringify({ email: normalizedEmail, password }));
          } else {
            localStorage.removeItem("rememberedUser");
          }
          onLogin();
        } else {
          setError("Email atau sandi salah. Silahkan coba lagi.");
        }
      }
    }
  };

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false);
        setIsRegisterMode(false);
        setPassword("");
        setError("");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  const toggleMode = () => {
    setIsRegisterMode(!isRegisterMode);
    setEmail("");
    setPassword("");
    setName("");
    setError("");
    setShowSuccess(false);
  };

  return (
    <div className="min-h-screen bg-brand-paper flex flex-col lg:flex-row overflow-hidden relative">
      <AnimatePresence>
        {showResetSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[110] w-full max-w-sm px-6"
          >
            <div className="bg-brand-ink text-white p-6 rounded-3xl shadow-2xl flex items-center gap-4 border border-white/10">
              <div className="w-10 h-10 bg-brand-teal rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-brand-teal mb-1">Email Terikirim</p>
                <p className="text-xs text-white/70 leading-relaxed">Instruksi pemulihan sandi telah dikirim ke <span className="text-white font-bold">{email}</span></p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-ink/90 backdrop-blur-md flex items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-brand-paper p-12 rounded-[3rem] max-w-sm w-full shadow-2xl"
            >
              <div className="w-20 h-20 bg-brand-teal/10 rounded-full flex items-center justify-center mb-8 mx-auto">
                <CheckCircle2 className="w-10 h-10 text-brand-teal" />
              </div>
              <h3 className="serif text-3xl text-brand-ink mb-4 italic">Pendaftaran Berhasil!</h3>
              <p className="text-brand-ink/60 text-sm leading-relaxed mb-8">
                Akun Anda telah dibuat. Silahkan masuk menggunakan email dan kata sandi Anda.
              </p>
              <div className="flex justify-center">
                <div className="w-8 h-8 border-4 border-brand-teal/20 border-t-brand-teal rounded-full animate-spin" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Brand Side */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-brand-ink items-center justify-center p-12 overflow-hidden text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.6, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src="/brochure-assets/house-exterior.png" 
            alt="Luxury House" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-transparent to-brand-ink/40" />
        </motion.div>

        <div className="relative z-10 max-w-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={isRegisterMode ? "register" : "login"}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-20 h-20 bg-brand-teal/20 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center mb-8 mx-auto">
                <Sparkles className="w-10 h-10 text-brand-teal" />
              </div>
              <h1 className="serif text-5xl lg:text-7xl text-white font-light mb-6 leading-tight">
                {isRegisterMode ? (
                  <>Mulai <br /><span className="italic text-brand-terracotta">Langkah Baru</span></>
                ) : (
                  <>Wujudkan <br /><span className="italic text-brand-terracotta">Hunian Impian</span></>
                )}
              </h1>
              <div className="h-px w-24 bg-brand-terracotta/50 mx-auto mb-8" />
              <p className="text-brand-paper/60 text-lg font-light leading-relaxed">
                {isRegisterMode 
                  ? "Daftar hari ini dan dapatkan akses prioritas ke peluncuran klaster terbaru kami."
                  : "Bergabunglah bersama keluarga HomePath dan temukan kenyamanan yang Anda idamkan selama ini."}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating Accent */}
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-20 w-32 h-32 bg-brand-terracotta/20 backdrop-blur-3xl rounded-full" 
        />
      </div>

      {/* Auth Form Side */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-24 relative bg-brand-paper min-h-screen">
        {/* Mobile Backdrop Image */}
        <div className="absolute inset-0 lg:hidden opacity-5 pointer-events-none">
          <img 
            src="/brochure-assets/house-exterior.png" 
            alt="House" 
            className="w-full h-full object-cover"
          />
        </div>

        <motion.div
          layout
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md relative z-10"
        >
          {isRegisterMode && (
            <button 
              onClick={toggleMode}
              className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-teal hover:text-brand-ink transition-colors mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Kembali ke Masuk
            </button>
          )}

          <div className="mb-10">
            <span className="inline-block px-4 py-1 bg-brand-beige text-brand-teal text-[10px] font-bold rounded-full mb-6 uppercase tracking-widest">
              {isRegisterMode ? "Pendaftaran Akun" : "Portal HomePath"}
            </span>
            <h2 className="serif text-4xl text-brand-ink font-light mb-4">
              {isRegisterMode ? (
                <>Buat <span className="italic text-brand-terracotta">Akun Baru</span></>
              ) : (
                <>Selamat <span className="italic text-brand-terracotta">Datang</span></>
              )}
            </h2>
            <p className="text-brand-ink/40 text-xs font-bold uppercase tracking-widest">
              {isRegisterMode 
                ? "Lengkapi data diri Anda untuk memulai"
                : "Silahkan masuk ke akun HomePath Anda"}
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 overflow-hidden"
              >
                <div className="bg-brand-terracotta/10 border border-brand-terracotta/20 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-terracotta rounded-full animate-pulse" />
                  <p className="text-[10px] uppercase tracking-widest font-bold text-brand-terracotta leading-none">
                    {error}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {isRegisterMode && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="group"
                  >
                    <label className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 ml-4 mb-2 block group-focus-within:text-brand-teal transition-colors">
                      Nama Lengkap
                    </label>
                    <div className="relative">
                      <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-teal/50 group-focus-within:text-brand-teal transition-colors" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama Lengkap Anda"
                        className="w-full bg-transparent border-b-2 border-brand-beige py-4 px-14 text-sm focus:border-brand-teal outline-none text-brand-ink transition-all placeholder:text-brand-ink/20"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="group">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 ml-4 mb-2 block group-focus-within:text-brand-teal transition-colors">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-teal/50 group-focus-within:text-brand-teal transition-colors" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full bg-transparent border-b-2 border-brand-beige py-4 px-14 text-sm focus:border-brand-teal outline-none text-brand-ink transition-all placeholder:text-brand-ink/20"
                  />
                </div>
              </div>

              <div className="group">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 ml-4 mb-2 block group-focus-within:text-brand-teal transition-colors">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-teal/50 group-focus-within:text-brand-teal transition-colors" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={isRegisterMode ? "Min. 8 karakter" : "Masukkan sandi"}
                    className="w-full bg-transparent border-b-2 border-brand-beige py-4 px-14 text-sm focus:border-brand-teal outline-none text-brand-ink transition-all placeholder:text-brand-ink/20"
                  />
                </div>
              </div>
            </div>

            {!isRegisterMode && (
              <div className="flex items-center justify-between">
                <label 
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => setRememberMe(!rememberMe)}
                >
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${rememberMe ? 'bg-brand-teal border-brand-teal' : 'border-brand-beige group-hover:border-brand-teal'}`}>
                    <motion.div 
                      initial={false}
                      animate={{ scale: rememberMe ? 1 : 0, opacity: rememberMe ? 1 : 0 }}
                      className="w-2.5 h-2.5 rounded-sm bg-white" 
                    />
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest font-bold transition-colors ${rememberMe ? 'text-brand-ink' : 'text-brand-ink/40'}`}>Ingat Saya</span>
                </label>
                <button 
                  type="button" 
                  onClick={handleForgotPassword}
                  className="text-[10px] uppercase tracking-widest font-bold text-brand-terracotta hover:opacity-70 transition-opacity"
                >
                  Lupa Sandi?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-brand-teal text-white py-6 rounded-full text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-3 hover:bg-brand-ink transition-all shadow-2xl shadow-brand-teal/10 group overflow-hidden relative"
            >
              <span className="relative z-10 flex items-center gap-3">
                {isRegisterMode ? "Daftar Sekarang" : "Masuk Sekarang"} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-brand-ink translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>

            <div className="text-center pt-8 border-t border-brand-beige/50">
              <p className="text-[10px] uppercase tracking-widest text-brand-ink/30 font-bold">
                {isRegisterMode ? (
                  <>Sudah memiliki akun? <span onClick={toggleMode} className="text-brand-teal cursor-pointer hover:underline underline-offset-4 ml-2">Masuk sekarang</span></>
                ) : (
                  <>Belum punya akun? <span onClick={toggleMode} className="text-brand-teal cursor-pointer hover:underline underline-offset-4 ml-2">Daftar sekarang</span></>
                )}
              </p>
            </div>
          </form>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute top-12 right-12 w-24 h-24 border border-brand-beige rounded-full flex items-center justify-center opacity-20 rotate-12">
          <div className="w-20 h-20 border border-brand-beige rounded-full" />
        </div>
      </div>
    </div>
  );
}
