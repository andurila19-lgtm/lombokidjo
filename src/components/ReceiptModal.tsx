'use client';

import React from 'react';
import { Order } from '@/lib/types';
import { formatRupiah } from '@/lib/initialData';

interface ReceiptModalProps {
  order: Order | null;
  onClose: () => void;
}

export default function ReceiptModal({ order, onClose }: ReceiptModalProps) {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 print:p-0 print:bg-white">
      <div className="bg-surface rounded-3xl max-w-md w-full p-6 shadow-2xl border border-outline-variant/30 animate-fadeIn max-h-[90vh] flex flex-col print:shadow-none print:border-none print:max-w-none print:w-full">
        
        {/* Header (Hidden in Print) */}
        <div className="flex justify-between items-center pb-3 border-b border-surface-container print:hidden">
          <div>
            <h3 className="font-serif text-lg font-bold text-on-surface">Rincian Struk Pesanan</h3>
            <p className="text-xs text-on-surface-variant">{order.tableName} • {order.orderTime}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-on-surface-variant hover:text-primary"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Printable Struk Body */}
        <div className="py-4 space-y-4 overflow-y-auto flex-1 text-xs font-mono bg-white p-4 rounded-2xl border border-gray-200 text-gray-800">
          
          {/* Logo & Header */}
          <div className="text-center space-y-1 pb-3 border-b border-dashed border-gray-300">
            <h2 className="font-serif font-bold text-base text-gray-900 tracking-tight">LOMBOK IDJO MADIUN</h2>
            <p className="text-[10px] text-gray-600">Jl. Kalimantan No. 36, Madiun</p>
            <p className="text-[10px] text-gray-600">Telp: 0812-3456-7890</p>
          </div>

          {/* Meta Info */}
          <div className="space-y-1 text-[11px] pb-3 border-b border-dashed border-gray-300">
            <div className="flex justify-between"><span>No Order:</span><span className="font-bold">{order.id}</span></div>
            <div className="flex justify-between"><span>Meja / Ruang:</span><span className="font-bold">{order.tableName}</span></div>
            <div className="flex justify-between"><span>Pelanggan:</span><span>{order.customerName}</span></div>
            <div className="flex justify-between"><span>Waktu:</span><span>{order.orderTime}</span></div>
            <div className="flex justify-between"><span>Status Bayar:</span><span className="font-bold text-primary">{order.paymentStatus}</span></div>
            {order.notes && order.notes !== '-' && (
              <div className="pt-1 text-[10px] text-gray-500 italic">Catatan: {order.notes}</div>
            )}
          </div>

          {/* Items */}
          <div className="space-y-2 pb-3 border-b border-dashed border-gray-300">
            {order.items.map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between">
                  <span className="font-bold">{item.quantity}x {item.name}</span>
                  <span>{formatRupiah(item.price * item.quantity)}</span>
                </div>
                {item.note && (
                  <div className="text-[10px] text-gray-500 italic pl-3">• {item.note}</div>
                )}
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal:</span>
              <span>{formatRupiah(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>PB1 (10%):</span>
              <span>{formatRupiah(order.tax)}</span>
            </div>
            <div className="flex justify-between font-bold text-sm text-gray-900 pt-2 border-t border-gray-300">
              <span>TOTAL:</span>
              <span>{formatRupiah(order.total)}</span>
            </div>
          </div>

          {/* Struk Footer */}
          <div className="text-center pt-4 border-t border-dashed border-gray-300 text-[10px] text-gray-500 space-y-1">
            <p className="font-bold">TERIMA KASIH ATAS KUNJUNGAN ANDA</p>
            <p>Sajian Hangat Sambal Idjo Khas Jawa</p>
          </div>

        </div>

        {/* Action Buttons (Hidden in Print) */}
        <div className="pt-3 flex gap-2 print:hidden">
          <button
            onClick={handlePrint}
            className="flex-1 bg-primary hover:bg-primary-container text-on-primary font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow"
          >
            <span className="material-symbols-outlined text-[16px]">print</span>
            <span>Cetak Struk Kasir</span>
          </button>
          <button
            onClick={onClose}
            className="bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
}
