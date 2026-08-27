'use client';

import React from 'react';
import Link from 'next/link';

export default function ProposalPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-surface-container-low text-on-surface py-8 px-4 sm:px-6 lg:px-8 print:p-0 print:bg-white">
      
      {/* Top Floating Print Bar (Hidden during Print) */}
      <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between bg-surface p-4 rounded-2xl border border-outline-variant/40 shadow-sm print:hidden">
        <div>
          <h2 className="font-serif font-bold text-sm text-on-surface">
            Dokumen Proposal & Panduan Konsep Digital
          </h2>
          <p className="text-[11px] text-on-surface-variant">
            Dokumen siap kirim / simpan PDF untuk Management Lombok Idjo Madiun
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="bg-primary hover:bg-primary-container text-on-primary font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
            <span>Simpan PDF / Cetak Proposal</span>
          </button>
          <Link
            href="/"
            className="bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold px-3 py-2 rounded-xl text-xs border border-outline-variant/40"
          >
            Kembali ke Web
          </Link>
        </div>
      </div>

      {/* PROPOSAL DOCUMENT CONTAINER */}
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-gray-200 print:shadow-none print:border-none print:p-0 space-y-8 text-gray-800 font-sans">
        
        {/* COVER / HEADER */}
        <div className="border-b-2 border-primary/20 pb-8 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Logo Lombok Idjo" className="h-12 w-12 object-contain rounded-full shadow-xs" />
              <div>
                <span className="font-serif text-2xl font-bold text-primary block leading-none">
                  Lombok Idjo Madiun
                </span>
                <span className="text-[11px] text-tertiary font-bold tracking-widest uppercase">
                  Modern Dining & Smart POS System
                </span>
              </div>
            </div>

            <div className="text-right text-xs text-gray-500">
              <span className="bg-primary/10 text-primary font-bold px-3 py-1 rounded-full inline-block text-[11px]">
                Proposal & Konsep Sistem
              </span>
              <div className="mt-1 font-medium">Agustus 2026</div>
            </div>
          </div>

          <div className="pt-4">
            <span className="text-xs uppercase font-bold text-tertiary tracking-widest block mb-1">
              [ Dokumen Resmi Penjelasan Konsep ]
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
              Transformasi Digital Alur Pemesanan & Reservasi Meja Rumah Makan Lombok Idjo Madiun
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
              Solusi sistem pemesanan modern berbasis <strong>QR Code Meja Fisik</strong>, <strong>Reservasi Kalender Otomatis</strong>, dan <strong>Dashboard Kasir / Kitchen Display Real-time</strong> untuk meningkatkan efisiensi operasional dan kenyamanan pelanggan.
            </p>
          </div>
        </div>

        {/* 1. LATAR BELAKANG & TANTANGAN RESTORAN */}
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-bold text-primary flex items-center gap-2 border-b border-gray-100 pb-2">
            <span className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">1</span>
            <span>Tantangan Operasional Restoran Tradisional</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-red-50/60 p-3.5 rounded-2xl border border-red-100 space-y-1">
              <strong className="text-red-900 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-red-600">hourglass_top</span>
                Antrean & Beban Pelayan di Jam Sibuk
              </strong>
              <p className="text-gray-600 leading-relaxed">
                Saat jam makan siang atau akhir pekan, tamu sering menunggu lama hanya untuk meminta buku menu dan memanggil pelayan mencatat pesanan.
              </p>
            </div>

            <div className="bg-red-50/60 p-3.5 rounded-2xl border border-red-100 space-y-1">
              <strong className="text-red-900 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-red-600">edit_note</span>
                Risiko Kesalahan Catatan Bumbu
              </strong>
              <p className="text-gray-600 leading-relaxed">
                Permintaan khusus tamu (cth: sambal dipisah, level pedas, es dipisah) berpotensi salah catat atau terlewat saat disampaikan verbal ke dapur.
              </p>
            </div>

            <div className="bg-red-50/60 p-3.5 rounded-2xl border border-red-100 space-y-1">
              <strong className="text-red-900 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-red-600">chat_bubble</span>
                Reservasi Manual via WhatsApp
              </strong>
              <p className="text-gray-600 leading-relaxed">
                Pencatatan reservasi manual berisiko meja bentrok (double-booking) atau chat admin terlewat saat admin sedang melayani tamu lain.
              </p>
            </div>

            <div className="bg-red-50/60 p-3.5 rounded-2xl border border-red-100 space-y-1">
              <strong className="text-red-900 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-red-600">sync_problem</span>
                Stok Menu Habis Terlambat Diketahui
              </strong>
              <p className="text-gray-600 leading-relaxed">
                Tamu sudah memilih menu tertentu di buku menu cetak, namun baru diberi tahu bahwa menu tersebut habis setelah pelayan ke dapur.
              </p>
            </div>
          </div>
        </section>

        {/* 2. SOLUSI 3 PILAR UTAMA */}
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-bold text-primary flex items-center gap-2 border-b border-gray-100 pb-2">
            <span className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">2</span>
            <span>Solusi Terintegrasi yang Dikembangkan</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            
            {/* Pilar 1 */}
            <div className="bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200/80 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
              </div>
              <h3 className="font-serif font-bold text-sm text-gray-900">1. QR Ordering Per Meja Fisik</h3>
              <p className="text-gray-600 leading-relaxed">
                Tiap meja memiliki standing tent card QR unik. Tamu memindai QR lewat kamera HP, memilih menu, menulis catatan bumbu, dan mengirim order langsung ke kasir.
              </p>
            </div>

            {/* Pilar 2 */}
            <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/80 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-tertiary text-white flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-[18px]">calendar_month</span>
              </div>
              <h3 className="font-serif font-bold text-sm text-gray-900">2. Reservasi Kalender Otomatis</h3>
              <p className="text-gray-600 leading-relaxed">
                Tamu dari rumah/kantor dapat memilih tanggal, jam kedatangan, jumlah tamu, dan area meja (AC/VIP/Gazebo) dengan konfirmasi instan & integrasi WhatsApp.
              </p>
            </div>

            {/* Pilar 3 */}
            <div className="bg-blue-50/60 p-4 rounded-2xl border border-blue-200/80 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-[#1b431e] text-white flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-[18px]">point_of_sale</span>
              </div>
              <h3 className="font-serif font-bold text-sm text-gray-900">3. Dashboard POS Kasir & Dapur</h3>
              <p className="text-gray-600 leading-relaxed">
                Layar kasir dan display dapur yang menerima pesanan secara real-time, mengontrol status masakan, saklar stok habis/tersedia, dan simulator cetak struk kasir.
              </p>
            </div>

          </div>
        </section>

        {/* 3. ALUR KERJA (WORKFLOW DIAGRAM) */}
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-bold text-primary flex items-center gap-2 border-b border-gray-100 pb-2">
            <span className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">3</span>
            <span>Alur Pemesanan di Meja Restoran (Dine-In)</span>
          </h2>

          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center">
              
              <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-xs space-y-1">
                <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold inline-flex items-center justify-center">1</span>
                <div className="font-bold text-gray-900">Scan QR di Meja</div>
                <div className="text-[10px] text-gray-500">Tamu duduk di meja & scan QR via kamera HP</div>
              </div>

              <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-xs space-y-1">
                <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold inline-flex items-center justify-center">2</span>
                <div className="font-bold text-gray-900">Pilih & Catat Menu</div>
                <div className="text-[10px] text-gray-500">Pilih menu, porsi, catatan bumbu, lalu checkout</div>
              </div>

              <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-xs space-y-1">
                <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold inline-flex items-center justify-center">3</span>
                <div className="font-bold text-gray-900">Dapur Memasak</div>
                <div className="text-[10px] text-gray-500">Order masuk live ke POS, dapur klik Masak & Siap</div>
              </div>

              <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-xs space-y-1">
                <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold inline-flex items-center justify-center">4</span>
                <div className="font-bold text-gray-900">Selesai & Struk</div>
                <div className="text-[10px] text-gray-500">Pelayan antar menu, tamu bayar kasir & cetak struk</div>
              </div>

            </div>
          </div>
        </section>

        {/* 4. MANFAAT BISNIS & EFISIENSI */}
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-bold text-primary flex items-center gap-2 border-b border-gray-100 pb-2">
            <span className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">4</span>
            <span>Manfaat Nyata Bagi Manajemen Lombok Idjo</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex items-start gap-2.5">
              <span className="material-symbols-outlined text-primary text-[20px]">speed</span>
              <div>
                <strong className="text-gray-900 block">Perputaran Meja Lebih Cepat (*Table Turnover*)</strong>
                <span className="text-gray-600">Waktu tunggu pesan terpangkas 5–10 menit per meja, melayani lebih banyak tamu saat jam sibuk.</span>
              </div>
            </div>

            <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex items-start gap-2.5">
              <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
              <div>
                <strong className="text-gray-900 block">Akurasi Pesanan & Zero Miskomunikasi</strong>
                <span className="text-gray-600">Catatan khusus dari tamu tercetak presisi di dapur tanpa risiko pelayan salah dengar/salah catat.</span>
              </div>
            </div>

            <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex items-start gap-2.5">
              <span className="material-symbols-outlined text-primary text-[20px]">inventory_2</span>
              <div>
                <strong className="text-gray-900 block">Kontrol Stok Real-time 1 Detik</strong>
                <span className="text-gray-600">Menu yang habis bisa dimatikan langsung oleh kasir dan seketika nonaktif di seluruh HP tamu.</span>
              </div>
            </div>

            <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex items-start gap-2.5">
              <span className="material-symbols-outlined text-primary text-[20px]">branding_watermark</span>
              <div>
                <strong className="text-gray-900 block">Meningkatkan Citra Brand Modern</strong>
                <span className="text-gray-600">Memperkuat identitas Lombok Idjo sebagai restoran keluarga khas Nusantara yang modern dan ramah teknologi.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. TAUTAN DEMO & CARA PENGUJIAN */}
        <section className="space-y-3 bg-emerald-50/70 p-5 rounded-3xl border border-emerald-200">
          <h2 className="font-serif text-lg font-bold text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">link</span>
            <span>Akses Live Demo & Pengujian Sistem</span>
          </h2>
          <p className="text-xs text-gray-700 leading-relaxed">
            Sistem telah aktif dan siap diuji coba langsung oleh pihak manajemen melalui tautan berikut:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1">
            <div className="bg-white p-3 rounded-xl border border-emerald-200 shadow-xs">
              <span className="text-[10px] font-bold text-emerald-800 uppercase block">1. Simulasi QR Meja 03 (Customer):</span>
              <span className="font-mono text-[11px] text-primary font-bold block mt-0.5">
                https://lombokidjo.vercel.app/order/meja-03
              </span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-emerald-200 shadow-xs">
              <span className="text-[10px] font-bold text-emerald-800 uppercase block">2. Kasir POS & Live Dapur (Kitchen):</span>
              <span className="font-mono text-[11px] text-primary font-bold block mt-0.5">
                https://lombokidjo.vercel.app/dashboard/orders
              </span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-emerald-200 shadow-xs">
              <span className="text-[10px] font-bold text-emerald-800 uppercase block">3. Reservasi Meja Kalender:</span>
              <span className="font-mono text-[11px] text-primary font-bold block mt-0.5">
                https://lombokidjo.vercel.app/reservasi
              </span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-emerald-200 shadow-xs">
              <span className="text-[10px] font-bold text-emerald-800 uppercase block">4. Standing Tent Card QR Meja:</span>
              <span className="font-mono text-[11px] text-primary font-bold block mt-0.5">
                https://lombokidjo.vercel.app/dashboard/tables
              </span>
            </div>
          </div>
        </section>

        {/* 6. PENUTUP & KONTAK */}
        <div className="pt-4 border-t border-gray-200 text-xs text-gray-600 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <div className="font-bold text-gray-900">Disusun oleh: Anduril (Amadd)</div>
            <div>Madiun, Jawa Timur • Terbuka untuk diskusi teknis & penyesuaian operasional</div>
          </div>

          <div className="text-right">
            <span className="text-[11px] text-primary font-bold block">Rumah Makan Lombok Idjo Madiun</span>
            <span className="text-[10px] text-gray-500">Jl. Kalimantan No. 36, Madiun</span>
          </div>
        </div>

      </div>

    </div>
  );
}
