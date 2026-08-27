'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useStore } from '@/context/StoreContext';

export default function OrderLandingPage() {
  const { tables } = useStore();

  return (
    <>
      <Navbar />

      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Info Banner */}
        <div className="bg-surface rounded-3xl p-8 border border-outline-variant/40 shadow-sm text-center max-w-2xl mx-auto space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-inner">
            <span className="material-symbols-outlined text-3xl">qr_code_scanner</span>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary font-serif italic block">
              [ Sistem QR Ordering Meja ]
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-on-surface">
              Scan QR Code Pada Meja Anda
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Untuk memesan makanan dan minuman langsung dari tempat duduk, silakan buka kamera smartphone Anda dan arahkan ke stiker QR Code yang berada di atas meja santap Anda.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/menu"
              className="bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold px-5 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-outline-variant/40"
            >
              <span className="material-symbols-outlined text-[16px]">menu_book</span>
              <span>Lihat Buku Menu Publik</span>
            </Link>
            <Link
              href="/reservasi"
              className="bg-primary hover:bg-primary-container text-on-primary font-bold px-5 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow"
            >
              <span className="material-symbols-outlined text-[16px]">calendar_month</span>
              <span>Reservasi Meja Sebelum Datang</span>
            </Link>
          </div>
        </div>

        {/* SIMULATOR SCAN QR MEJA (FOR DEMO & TESTING) */}
        <div className="mt-12 pt-8 border-t border-outline-variant/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-serif font-bold text-base text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-tertiary">tune</span>
                <span>Simulator Scan QR Meja (Mode Demo Stakeholder)</span>
              </h2>
              <p className="text-xs text-on-surface-variant">
                Pilih nomor meja di bawah ini untuk mensimulasikan hasil pemindaian kamera HP pada stiker QR meja fisik:
              </p>
            </div>
            <span className="text-[11px] bg-primary/10 text-primary font-bold px-2.5 py-1 rounded-full whitespace-nowrap self-start sm:self-auto">
              Tiap meja memiliki URL khusus
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {tables.map((tbl) => (
              <Link
                key={tbl.id}
                href={`/order/${tbl.id}`}
                className="bg-surface p-3.5 rounded-2xl border border-outline-variant/40 hover:border-primary shadow-xs hover:shadow-md transition-all text-center space-y-1.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-surface-container group-hover:bg-primary/10 text-primary mx-auto flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-xl">table_restaurant</span>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-on-surface group-hover:text-primary">
                    {tbl.name}
                  </h3>
                  <p className="text-[10px] text-on-surface-variant">{tbl.type} • {tbl.capacity} Pax</p>
                </div>
                <div className="pt-1">
                  <span className="text-[10px] font-bold text-primary group-hover:underline flex items-center justify-center gap-0.5">
                    <span>Buka Sesi Meja</span>
                    <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </>
  );
}
