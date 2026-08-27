'use client';

import React from 'react';
import { Table } from '@/lib/types';
import Link from 'next/link';

interface TableQrModalProps {
  table: Table | null;
  onClose: () => void;
}

export default function TableQrModal({ table, onClose }: TableQrModalProps) {
  if (!table) return null;

  const orderUrl = `/order/${table.id}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 print:p-0 print:bg-white">
      <div className="bg-surface rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-outline-variant/30 animate-fadeIn text-center space-y-4 print:shadow-none print:border-none">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-2 border-b border-surface-container print:hidden">
          <span className="text-xs font-bold text-primary uppercase tracking-wider">
            Standing Tent Card
          </span>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface p-1">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Tent Card Body */}
        <div className="bg-white p-6 rounded-3xl border-2 border-primary/20 shadow-sm space-y-4 text-gray-900">
          
          <div className="space-y-1">
            <div className="inline-block px-3 py-1 bg-primary text-white font-serif font-bold text-xs rounded-full">
              Lombok Idjo Madiun
            </div>
            <h2 className="font-serif text-2xl font-bold text-primary">{table.name}</h2>
            <p className="text-xs text-gray-500">{table.type} • Kapasitas {table.capacity} Orang</p>
          </div>

          {/* SVG QR Code Simulation */}
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 inline-block shadow-inner">
            <svg
              className="w-44 h-44 mx-auto"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="200" height="200" fill="white" />
              {/* Corner 1 */}
              <rect x="20" y="20" width="50" height="50" fill="#245a27" rx="6" />
              <rect x="28" y="28" width="34" height="34" fill="white" rx="4" />
              <rect x="36" y="36" width="18" height="18" fill="#245a27" rx="2" />
              {/* Corner 2 */}
              <rect x="130" y="20" width="50" height="50" fill="#245a27" rx="6" />
              <rect x="138" y="28" width="34" height="34" fill="white" rx="4" />
              <rect x="146" y="36" width="18" height="18" fill="#245a27" rx="2" />
              {/* Corner 3 */}
              <rect x="20" y="130" width="50" height="50" fill="#245a27" rx="6" />
              <rect x="28" y="138" width="34" height="34" fill="white" rx="4" />
              <rect x="36" y="146" width="18" height="18" fill="#245a27" rx="2" />
              {/* QR Pattern Bits */}
              <rect x="80" y="25" width="12" height="12" fill="#245a27" />
              <rect x="100" y="25" width="12" height="12" fill="#245a27" />
              <rect x="80" y="45" width="24" height="12" fill="#245a27" />
              <rect x="25" y="80" width="12" height="24" fill="#245a27" />
              <rect x="45" y="80" width="24" height="12" fill="#245a27" />
              <rect x="80" y="80" width="40" height="40" fill="#245a27" rx="4" />
              <rect x="90" y="90" width="20" height="20" fill="white" rx="2" />
              <rect x="95" y="95" width="10" height="10" fill="#245a27" />
              <rect x="130" y="80" width="24" height="12" fill="#245a27" />
              <rect x="160" y="95" width="15" height="15" fill="#245a27" />
              <rect x="80" y="135" width="15" height="15" fill="#245a27" />
              <rect x="105" y="145" width="20" height="12" fill="#245a27" />
              <rect x="135" y="135" width="45" height="45" fill="#245a27" rx="4" />
            </svg>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-bold text-gray-800 flex items-center justify-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-primary">qr_code_scanner</span>
              <span>Scan untuk Pesan dari Meja</span>
            </p>
            <p className="text-[10px] text-gray-500">
              Buka kamera HP Anda, arahkan ke QR Code di atas tanpa perlu antre di kasir.
            </p>
          </div>

        </div>

        {/* Action CTAs */}
        <div className="space-y-2 pt-1 print:hidden">
          <Link
            href={orderUrl}
            className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow"
          >
            <span className="material-symbols-outlined text-[16px]">visibility</span>
            <span>Uji Buka Halaman Pesan Meja Ini</span>
          </Link>
          
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="flex-1 bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold py-2 rounded-xl text-xs flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">print</span>
              <span>Cetak Tent Card</span>
            </button>
            <button
              onClick={onClose}
              className="bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold px-4 py-2 rounded-xl text-xs"
            >
              Tutup
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
