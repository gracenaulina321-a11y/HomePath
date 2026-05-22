import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  CreditCard,
  FileText,
  Home,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { housesCatalog, type House } from "./KatalogLengkap";

type BookingStatus = "available" | "booked" | "soldOut";
type BookingTransactionStatus = Exclude<BookingStatus, "available">;
type PaymentMethod = "bni" | "bca" | "bri" | "visa" | "mastercard" | "jcb";

interface BookingProps {
  onBack: () => void;
  bookingUnitIds: number[];
  onBookingUnitIdsChange: React.Dispatch<React.SetStateAction<number[]>>;
  unitTransactionStatus: Record<number, BookingTransactionStatus>;
  onUnitTransactionStatusChange: React.Dispatch<React.SetStateAction<Record<number, BookingTransactionStatus>>>;
}

const statusMeta: Record<BookingStatus, {
  label: string;
  dotClass: string;
  badgeClass: string;
}> = {
  available: {
    label: "Tersedia",
    dotClass: "bg-emerald-500",
    badgeClass: "bg-emerald-500 text-white border-emerald-400",
  },
  booked: {
    label: "Sudah Booking",
    dotClass: "bg-amber-400",
    badgeClass: "bg-amber-400 text-brand-ink border-amber-300",
  },
  soldOut: {
    label: "Sold Out",
    dotClass: "bg-red-600",
    badgeClass: "bg-red-600 text-white border-red-500",
  },
};

const formatRupiahFromMillions = (amount: number) => {
  if (amount >= 1000) {
    return `Rp ${new Intl.NumberFormat("id-ID", {
      maximumFractionDigits: 1,
    }).format(amount / 1000)} Miliar`;
  }

  return `Rp ${new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(amount)} Juta`;
};

const paymentMethods: Array<{
  id: PaymentMethod;
  label: string;
  desc: string;
  badgeClass: string;
}> = [
  { id: "bni", label: "BNI", desc: "Bank BNI", badgeClass: "bg-orange-500 text-white" },
  { id: "bca", label: "BCA", desc: "Bank BCA", badgeClass: "bg-blue-700 text-white" },
  { id: "bri", label: "BRI", desc: "Bank BRI", badgeClass: "bg-sky-600 text-white" },
  { id: "visa", label: "VISA", desc: "Kartu Debit/Kredit", badgeClass: "bg-blue-800 text-white" },
  { id: "mastercard", label: "MC", desc: "Mastercard", badgeClass: "bg-black text-white" },
  { id: "jcb", label: "JCB", desc: "Kartu JCB", badgeClass: "bg-green-600 text-white" },
];

export default function Booking({
  onBack,
  bookingUnitIds,
  onBookingUnitIdsChange,
  unitTransactionStatus,
  onUnitTransactionStatusChange,
}: BookingProps) {
  const [selectedHouseId, setSelectedHouseId] = useState<number | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>("bca");
  const [dpPercent, setDpPercent] = useState(10);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [lastPaidHouseTitle, setLastPaidHouseTitle] = useState("");
  const [lastPaymentMode, setLastPaymentMode] = useState<"dp" | "full">("dp");
  const paymentPanelRef = useRef<HTMLElement | null>(null);

  const bookedHouses = useMemo(() => {
    return housesCatalog.filter((house) => (
      bookingUnitIds.includes(house.id) && unitTransactionStatus[house.id] !== "soldOut"
    ));
  }, [bookingUnitIds, unitTransactionStatus]);

  const selectedHouse = useMemo<House | null>(() => {
    if (bookedHouses.length === 0) {
      return null;
    }

    return bookedHouses.find((house) => house.id === selectedHouseId) ?? bookedHouses[0];
  }, [bookedHouses, selectedHouseId]);

  const statusCounts = useMemo(() => {
    return housesCatalog.reduce<Record<BookingStatus, number>>(
      (counts, house) => {
        const status = unitTransactionStatus[house.id] ?? "available";
        counts[status] += 1;
        return counts;
      },
      { available: 0, booked: 0, soldOut: 0 }
    );
  }, [unitTransactionStatus]);

  useEffect(() => {
    if (!selectedHouse && bookedHouses[0]) {
      setSelectedHouseId(bookedHouses[0].id);
    }
  }, [bookedHouses, selectedHouse]);

  const selectBookedHouse = (houseId: number) => {
    setSelectedHouseId(houseId);
    setPaymentSuccess(false);

    window.setTimeout(() => {
      paymentPanelRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);
  };

  const handlePaymentSubmit = (paymentMode: "dp" | "full") => (event: React.FormEvent) => {
    event.preventDefault();

    if (!selectedHouse) {
      return;
    }

    setLastPaidHouseTitle(selectedHouse.title);
    setLastPaymentMode(paymentMode);
    onUnitTransactionStatusChange((currentStatus) => ({
      ...currentStatus,
      [selectedHouse.id]: paymentMode === "full" ? "soldOut" : "booked",
    }));

    if (paymentMode === "full") {
      onBookingUnitIdsChange((currentIds) => currentIds.filter((houseId) => houseId !== selectedHouse.id));
    }

    setPaymentSuccess(true);

    window.setTimeout(() => {
      setPaymentSuccess(false);
    }, 4500);
  };

  return (
    <section id="booking" className="min-h-screen bg-brand-paper pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <button
              onClick={onBack}
              className="flex items-center gap-3 text-xs uppercase tracking-widest font-bold text-brand-teal hover:text-brand-ink transition-colors group mb-6"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Kembali ke Katalog
            </button>
            <span className="inline-flex items-center gap-2 px-4 py-1 bg-brand-beige text-brand-teal text-[10px] font-bold rounded-full mb-4 uppercase tracking-widest">
              <Home className="w-3.5 h-3.5" />
              Daftar Booking
            </span>
            <h1 className="serif text-4xl md:text-6xl font-light text-brand-ink leading-tight">
              Booking <span className="italic text-brand-terracotta">Unit Rumah</span>
            </h1>
            <p className="text-brand-ink/50 text-sm max-w-2xl mt-4 font-light">
              Unit yang sudah dibooking dari katalog akan masuk ke halaman ini. Pilih unit booking aktif untuk melanjutkan pembayaran lunas.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 w-full lg:w-auto">
            {(["soldOut", "booked", "available"] as BookingStatus[]).map((status) => (
              <div key={status} className="bg-white border border-brand-beige rounded-2xl px-4 py-3 min-w-28">
                <span className={`w-2.5 h-2.5 rounded-full block mb-2 ${statusMeta[status].dotClass}`} />
                <strong className="serif text-2xl font-light text-brand-ink">{statusCounts[status]}</strong>
                <span className="block mt-1 text-[8px] uppercase tracking-widest font-bold text-brand-ink/40">
                  {statusMeta[status].label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {paymentSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 rounded-3xl bg-brand-ink text-white border border-white/10 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <h3 className="serif text-2xl font-light italic">Pelunasan Berhasil</h3>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-white/60 mt-1">
                    {lastPaymentMode === "full"
                      ? `${lastPaidHouseTitle} sudah berpindah menjadi sold out.`
                      : `${lastPaidHouseTitle} sudah masuk status sudah booking.`}
                  </p>
                </div>
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold bg-white/10 rounded-full px-4 py-2">
                {lastPaymentMode === "full" ? "Kavling merah" : "Kavling kuning"}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {bookedHouses.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-brand-beige bg-white/60 p-10 md:p-16 text-center">
            <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-beige text-brand-teal">
              <CreditCard className="w-7 h-7" />
            </span>
            <h2 className="serif text-3xl md:text-4xl font-light text-brand-ink mb-3">
              Belum Ada Unit <span className="italic text-brand-terracotta">Booking</span>
            </h2>
            <p className="text-sm text-brand-ink/50 max-w-xl mx-auto leading-relaxed mb-8">
              Silakan booking unit terlebih dahulu dari halaman katalog atau peta kavling. Setelah DP berhasil, unit akan otomatis muncul di sini untuk pelunasan.
            </p>
            <button
              onClick={onBack}
              className="bg-brand-teal text-white px-8 py-4 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-brand-ink transition-colors"
            >
              Pilih Unit di Katalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_430px] gap-8 items-start">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {bookedHouses.map((house) => {
                const isSelected = selectedHouse?.id === house.id;

                return (
                  <button
                    key={house.id}
                    type="button"
                    onClick={() => selectBookedHouse(house.id)}
                    className={`group text-left bg-white rounded-[2rem] overflow-hidden border transition-all shadow-sm hover:shadow-xl ${
                      isSelected ? "border-amber-400 ring-2 ring-amber-300/35" : "border-brand-beige"
                    }`}
                  >
                    <div className="relative aspect-[16/10] bg-brand-beige overflow-hidden">
                      <img
                        src={house.image}
                        alt={house.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <span className={`absolute top-4 left-4 text-[9px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-full border ${statusMeta.booked.badgeClass}`}>
                        {statusMeta.booked.label}
                      </span>
                      {isSelected && (
                        <span className="absolute top-4 right-4 bg-brand-ink text-white text-[9px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-full">
                          Dipilih
                        </span>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <h3 className="serif text-2xl font-light text-brand-ink">{house.title}</h3>
                          <p className="flex items-center gap-1.5 text-xs text-brand-ink/45 mt-2">
                            <MapPin className="w-3.5 h-3.5 text-brand-teal" />
                            {house.location}
                          </p>
                        </div>
                        <span className="font-serif italic font-bold text-brand-terracotta whitespace-nowrap">
                          {house.price}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center bg-brand-paper border border-brand-beige rounded-2xl p-3 mb-4">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/55">
                          <strong className="block text-brand-ink text-xs">{house.beds} KT</strong>
                          Kamar
                        </span>
                        <span className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/55">
                          <strong className="block text-brand-ink text-xs">{house.sqft} M2</strong>
                          Bangunan
                        </span>
                        <span className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/55">
                          <strong className="block text-brand-ink text-xs">{house.landSize} M2</strong>
                          Tanah
                        </span>
                      </div>

                      <span className="block w-full rounded-xl bg-brand-ink text-white py-3 text-center text-[9px] uppercase tracking-widest font-bold group-hover:bg-brand-teal transition-colors">
                        Lanjut Pembayaran
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedHouse && (
              <aside
                ref={paymentPanelRef}
                className="scroll-mt-28 xl:sticky xl:top-28 bg-white border border-brand-beige rounded-[2rem] shadow-xl shadow-brand-teal/5 overflow-hidden"
              >
                <div className="relative aspect-[16/10] bg-brand-ink">
                  <img
                    src={selectedHouse.image}
                    alt={selectedHouse.title}
                    className="w-full h-full object-cover opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/95 to-transparent p-6 pt-20">
                    <span className={`inline-block text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border mb-3 ${statusMeta.booked.badgeClass}`}>
                      {statusMeta.booked.label}
                    </span>
                    <h2 className="serif text-3xl font-light text-white">{selectedHouse.title}</h2>
                    <p className="text-brand-paper/65 text-xs mt-2">{selectedHouse.location}</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-1">
                    <CreditCard className="w-4 h-4 text-brand-teal" />
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-brand-teal">
                      Pembayaran Booking
                    </h3>
                  </div>
                  <p className="text-xs text-brand-ink/45 uppercase tracking-tighter mb-5">
                    Bayar DP untuk membuat kavling kuning, lalu bayar lunas untuk membuat kavling sold out merah.
                  </p>

                  <div className="mb-5 rounded-2xl border border-amber-100 bg-amber-50 p-4">
                    <span className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/45 block mb-1">
                      DP Rumah
                    </span>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <strong className="serif text-xl font-light text-brand-ink">DP {dpPercent}%</strong>
                        <p className="text-[10px] uppercase tracking-wider font-bold text-brand-ink/45 mt-1">
                          Setelah DP, kavling menjadi kuning
                        </p>
                      </div>
                      <span className="w-3 h-3 rounded-full mt-2 bg-amber-400" />
                    </div>
                  </div>

                  <form onSubmit={handlePaymentSubmit("dp")} className="space-y-5">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-brand-paper border border-brand-beige rounded-xl p-4">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/40 block mb-1">Harga</span>
                        <strong className="serif text-base text-brand-ink">{formatRupiahFromMillions(selectedHouse.priceRaw)}</strong>
                      </div>
                      <div className="bg-brand-paper border border-brand-beige rounded-xl p-4">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/40 block mb-1">DP Dipilih</span>
                        <strong className="serif text-base text-brand-ink">{dpPercent}%</strong>
                      </div>
                      <div className="bg-brand-teal text-white rounded-xl p-4">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-white/70 block mb-1">Total DP</span>
                        <strong className="serif text-base">{formatRupiahFromMillions((selectedHouse.priceRaw * dpPercent) / 100)}</strong>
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
                            className={`h-11 rounded-xl text-[10px] uppercase tracking-widest font-bold border transition-all ${
                              dpPercent === percent
                                ? "bg-brand-teal text-white border-brand-teal"
                                : "bg-white text-brand-ink/60 border-brand-beige hover:border-brand-teal"
                            }`}
                          >
                            {percent}%
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-brand-ink mb-3">Metode pembayaran</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {paymentMethods.map((method) => {
                          const isSelected = selectedPaymentMethod === method.id;

                          return (
                            <button
                              key={method.id}
                              type="button"
                              onClick={() => setSelectedPaymentMethod(method.id)}
                              className={`rounded-2xl border p-3 text-left transition-all ${
                                isSelected
                                  ? "border-brand-teal bg-brand-paper ring-2 ring-brand-teal/20"
                                  : "border-brand-beige bg-white hover:border-brand-teal"
                              }`}
                            >
                              <span className={`inline-flex items-center justify-center rounded-md px-2 py-1 text-[9px] font-bold ${method.badgeClass}`}>
                                {method.label}
                              </span>
                              <span className="mt-2 block text-[9px] uppercase tracking-widest font-bold text-brand-ink/45">
                                {method.desc}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 space-y-3">
                        <div className="relative">
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={19}
                            placeholder={
                              ["bni", "bca", "bri"].includes(selectedPaymentMethod)
                                ? "Nomor rekening"
                                : "Nomor kartu"
                            }
                            className="w-full bg-brand-paper border border-brand-beige rounded-2xl h-14 pl-5 pr-32 text-sm font-semibold text-brand-ink outline-none focus:ring-1 focus:ring-brand-teal placeholder:text-brand-ink/45"
                          />
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1">
                            {paymentMethods
                              .filter((method) => method.id === selectedPaymentMethod)
                              .map((method) => (
                                <span key={method.id} className={`text-[8px] font-bold px-1.5 py-1 rounded-sm ${method.badgeClass}`}>
                                  {method.label}
                                </span>
                              ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {!["bni", "bca", "bri"].includes(selectedPaymentMethod) ? (
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={5}
                              placeholder="Tanggal kedaluwarsa"
                              className="w-full bg-brand-paper border border-brand-beige rounded-2xl h-14 px-5 text-sm font-semibold text-brand-ink outline-none focus:ring-1 focus:ring-brand-teal placeholder:text-brand-ink/45"
                            />
                          ) : (
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={6}
                              placeholder="Kode bank / OTP"
                              className="w-full bg-brand-paper border border-brand-beige rounded-2xl h-14 px-5 text-sm font-semibold text-brand-ink outline-none focus:ring-1 focus:ring-brand-teal placeholder:text-brand-ink/45"
                            />
                          )}
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={4}
                            placeholder={
                              ["bni", "bca", "bri"].includes(selectedPaymentMethod)
                                ? "Kode verifikasi"
                                : "Kode keamanan"
                            }
                            className="w-full bg-brand-paper border border-brand-beige rounded-2xl h-14 px-5 text-sm font-semibold text-brand-ink outline-none focus:ring-1 focus:ring-brand-teal placeholder:text-brand-ink/45"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-ink text-white py-4 rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-brand-teal transition-colors flex items-center justify-center gap-2"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Bayar DP Sekarang
                    </button>
                  </form>

                  <form onSubmit={handlePaymentSubmit("full")} className="mt-4">
                    <button
                      type="submit"
                      className="w-full bg-red-600 text-white py-4 rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-brand-ink transition-colors flex items-center justify-center gap-2"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Bayar Lunas Sekarang
                    </button>
                  </form>
                </div>
              </aside>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
