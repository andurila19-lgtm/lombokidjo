'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DishModal from '@/components/DishModal';
import { useStore } from '@/context/StoreContext';
import { MenuItem } from '@/lib/types';
import { formatRupiah } from '@/lib/initialData';

export default function HomePage() {
  const { menuItems } = useStore();
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const featuredDishes = menuItems.filter(m => m.isPopular).slice(0, 4);

  return (
    <>
      <Navbar />

      <main className="w-full overflow-x-hidden">
        {/* HERO SECTION */}
        <section className="relative w-full min-h-[85vh] lg:min-h-[640px] flex items-center justify-center bg-inverse-surface overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center w-full h-full opacity-60"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA6sAGzB-FqUMyb_I0IjEt4utfOoI2_tQbu8ZxSIikkJx4kwmMu1qUrfB0lnOkBRqMrVXsPn50gynmJNSTVhXomK3Q0wRMs-WXUrYBvsR-DV25VS-kGuqs8doqcExjqZ9AmCUix1ZxJ4IS1IEWrsG_N4j47L7sKOEygmoU2L29so4QbZA59GXVFv1kWirJHD1RYDBsOt3mvgtcxwTD1F70IsNZu-U3UeLDrYfODnwpcHhEI0dEBQ7GdKA')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-inverse-surface/65 to-inverse-surface/40" />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 text-center flex flex-col items-center">
            
            {/* Social Rating Badge */}
            <div className="inline-flex items-center gap-2 bg-surface/15 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 mb-6 shadow-xs">
              <div className="flex text-[#ffc107]">
                <span className="material-symbols-outlined text-[18px] filled-symbol">star</span>
                <span className="material-symbols-outlined text-[18px] filled-symbol">star</span>
                <span className="material-symbols-outlined text-[18px] filled-symbol">star</span>
                <span className="material-symbols-outlined text-[18px] filled-symbol">star</span>
                <span className="material-symbols-outlined text-[18px] filled-symbol">star</span>
              </div>
              <span className="text-xs sm:text-sm font-medium text-surface tracking-wide">
                4.8 / 5.0 (4.200+ Ulasan Google)
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-surface mb-3 tracking-tight">
              Lombok Idjo Madiun
            </h1>

            <p className="font-serif text-lg sm:text-2xl text-primary-fixed italic font-normal mb-5">
              "Tempatnja Makan Semoea Kalangan"
            </p>

            <p className="font-sans text-xs sm:text-base text-surface/90 max-w-2xl mb-8 leading-relaxed">
              Sajian autentik masakan khas Jawa dengan racikan sambal ijo legendaris, ayam goreng gurih renyah, dan kehangatan keluarga di Jl. Kalimantan No. 36, Madiun.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 items-center w-full sm:w-auto justify-center">
              <Link
                href="/reservasi"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-container text-on-primary px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-md transition-all hover:scale-102"
              >
                <span className="material-symbols-outlined text-[22px]">calendar_month</span>
                <span>Reservasi Meja Kalender</span>
              </Link>
              <Link
                href="/menu"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface/20 hover:bg-surface/30 text-surface border border-surface/40 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base backdrop-blur-sm transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">menu_book</span>
                <span>Lihat Buku Menu & Harga</span>
              </Link>
            </div>

          </div>
        </section>

        {/* 3 VALUE PILLARS */}
        <section className="py-12 bg-surface border-b border-outline-variant/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl">soup_kitchen</span>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-on-surface mb-1">Sambal Uleg Segar Mendadak</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Cabai hijau pilihan yang diuleg dadakan saat pesanan Anda masuk untuk menjamin kesegaran aroma dan tingkat kepedasan yang pas.
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl">qr_code_scanner</span>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-on-surface mb-1">QR Order Cepat di Meja</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Duduk di meja, scan QR code, pesan langsung dari HP tanpa perlu menunggu antrean pelayan yang sedang sibuk.
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl">groups</span>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-on-surface mb-1">Ruang VIP & Gazebo Asri</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Tersedia area indoor AC sejuk, gazebo taman dekat kolam ikan, serta ruang VIP private berkapasitas hingga 50 orang.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FEATURED MENU PREVIEW */}
        <section className="py-16 bg-surface-container-low" id="menu-unggulan">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-primary font-serif italic block mb-1">
                  [ Hidangan Favorit ]
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-on-surface">
                  Sajian Khas Paling Diminati
                </h2>
              </div>
              <Link
                href="/menu"
                className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-primary-container"
              >
                <span>Lihat Seluruh Menu (18+ Varian)</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredDishes.map((dish) => (
                <div
                  key={dish.id}
                  onClick={() => setSelectedDish(dish)}
                  className="bg-surface rounded-2xl overflow-hidden border border-outline-variant/30 shadow-xs hover:shadow-card-lift transition-all duration-300 flex flex-col cursor-pointer group"
                >
                  <div className="h-48 w-full relative overflow-hidden bg-surface-dim">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {dish.tag && (
                      <span className="absolute bottom-2.5 left-2.5 bg-primary text-on-primary text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow">
                        {dish.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-base text-on-surface group-hover:text-primary transition-colors">
                        {dish.name}
                      </h3>
                      <p className="text-xs text-on-surface-variant line-clamp-2 mt-1 leading-relaxed">
                        {dish.desc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-outline-variant/30 flex items-center justify-between">
                      <span className="text-sm font-bold text-primary font-serif">
                        {dish.formattedPrice}
                      </span>
                      <span className="text-xs font-semibold text-tertiary flex items-center gap-0.5">
                        <span>Lihat Detail</span>
                        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QR ORDER TEASER BANNER */}
        <section className="py-12 bg-primary text-on-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-secondary-container animate-ping"></span>
                <span>Fitur Digital Terbaru</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                Sedang Duduk di Meja Restoran?
              </h2>
              <p className="text-xs sm:text-sm text-primary-fixed max-w-xl">
                Scan QR code yang tertera pada nomor meja Anda atau klik tombol di samping untuk langsung memilih menu, menambah catatan bumbu, dan mengirim pesanan ke kasir secara instan!
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/order/meja-03"
                className="bg-white text-primary hover:bg-gray-100 font-bold px-6 py-3.5 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px] text-tertiary">qr_code_scanner</span>
                <span>Pesan Sekarang (Simulasi Meja 03)</span>
              </Link>
            </div>
          </div>
        </section>

        {/* RESERVATION CTA STRIP */}
        <section className="py-16 bg-surface">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-tertiary font-serif italic block">
              [ Reservasi & Acara ]
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-on-surface">
              Pastikan Meja Anda Tersedia Sebelum Berkunjung
            </h2>
            <p className="text-xs sm:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              Hindari antrean panjang pada jam makan siang dan akhir pekan. Pilih tanggal di kalender interaktif kami dan amankan slot waktu terbaik Anda sekarang.
            </p>
            <div className="pt-2 flex justify-center">
              <Link
                href="/reservasi"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-container text-on-primary font-bold px-8 py-3.5 rounded-xl text-base shadow-lg transition-all hover:scale-102"
              >
                <span className="material-symbols-outlined text-[22px]">event_seat</span>
                <span>Buka Kalender Reservasi Meja</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Dish Detail Modal */}
      {selectedDish && (
        <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
      )}
    </>
  );
}
