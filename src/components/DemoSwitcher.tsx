'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export default function DemoSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const { orders, reservations, resetAllData } = useStore();

  const pendingOrders = orders.filter(o => o.status === 'Menunggu' || o.status === 'Diproses').length;
  const todayReservations = reservations.length;

  return (
    <div className="fixed bottom-4 right-4 z-50 font-sans select-none text-xs print:hidden">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#245a27] text-white px-3.5 py-2.5 rounded-full shadow-2xl flex items-center gap-2 border-2 border-[#bbf7d0] hover:scale-105 transition-all duration-200 cursor-pointer"
        aria-label="Toggle Demo Switcher"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#86efac] animate-ping"></span>
        <span className="font-bold text-xs">Demo Flow Simulator</span>
        <span className="material-symbols-outlined text-[18px]">
          {isOpen ? 'expand_more' : 'tune'}
        </span>
      </button>

      {/* Expanded Menu Modal */}
      {isOpen && (
        <div className="absolute bottom-14 right-0 w-80 bg-[#162f18] text-white rounded-3xl p-4 shadow-2xl border border-[#2f7033] animate-fadeIn space-y-3">
          
          <div className="flex items-center justify-between pb-2 border-b border-[#245a27]">
            <div>
              <h4 className="font-serif font-bold text-sm text-[#dcfce7]">Lombok Idjo Next.js</h4>
              <span className="text-[10px] text-gray-300">Pilih alur skenario untuk demo management</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-gray-400 hover:text-white"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>

          {/* Section 1: Customer Flows */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-[#86efac] uppercase tracking-wider block">
              Alur Customer:
            </span>
            
            <Link
              href="/order/meja-03"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between p-2 rounded-xl bg-[#245a27]/60 hover:bg-[#245a27] text-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#86efac]">qr_code_scanner</span>
                <span>1. QR Order (Meja 03)</span>
              </div>
              <span className="text-[10px] bg-[#2f7033] px-2 py-0.5 rounded font-bold">Utama</span>
            </Link>

            <Link
              href="/reservasi"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between p-2 rounded-xl bg-[#245a27]/60 hover:bg-[#245a27] text-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#ffdbd0]">calendar_month</span>
                <span>2. Reservasi Kalender</span>
              </div>
              <span className="text-[10px] bg-[#85532a] px-2 py-0.5 rounded font-bold">Interaktif</span>
            </Link>

            <Link
              href="/menu"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between p-2 rounded-xl bg-[#245a27]/60 hover:bg-[#245a27] text-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-gray-300">restaurant_menu</span>
                <span>3. Digital Menu Interaktif</span>
              </div>
            </Link>
          </div>

          {/* Section 2: Management & Kitchen Flows */}
          <div className="space-y-1.5 pt-2 border-t border-[#245a27]">
            <span className="text-[10px] font-bold text-[#e7bdb1] uppercase tracking-wider block">
              Alur Internal / POS Kasir:
            </span>
            
            <Link
              href="/dashboard/orders"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between p-2 rounded-xl bg-[#85532a]/40 hover:bg-[#85532a] text-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#ffdbd0]">point_of_sale</span>
                <span>4. Kasir & Live Orders</span>
              </div>
              <span className="text-[10px] bg-[#a06737] px-2 py-0.5 rounded font-bold">
                {pendingOrders} Aktif
              </span>
            </Link>

            <Link
              href="/dashboard/reservations"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between p-2 rounded-xl bg-[#85532a]/40 hover:bg-[#85532a] text-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#86efac]">event_seat</span>
                <span>5. Dashboard Reservasi</span>
              </div>
              <span className="text-[10px] bg-[#245a27] px-2 py-0.5 rounded font-bold">
                {todayReservations} Tamu
              </span>
            </Link>

            <Link
              href="/dashboard/tables"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between p-2 rounded-xl bg-[#85532a]/40 hover:bg-[#85532a] text-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-gray-300">qr_code_2</span>
                <span>6. Table QR Code Generator</span>
              </div>
            </Link>
          </div>

          {/* Section 3: Reset Demo Data */}
          <div className="pt-2 border-t border-[#245a27] flex items-center justify-between text-[11px]">
            <span className="text-gray-300">State: Dynamic Next.js</span>
            <button
              onClick={() => {
                if (confirm('Reset ulang data demo pesanan dan reservasi?')) {
                  resetAllData();
                  alert('Data demo berhasil di-reset!');
                }
              }}
              className="text-red-300 hover:text-red-100 font-bold underline cursor-pointer"
            >
              Reset Data Demo
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
