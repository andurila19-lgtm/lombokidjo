'use client';

import React, { useState } from 'react';
import { MenuItem } from '@/lib/types';
import { useStore } from '@/context/StoreContext';
import Link from 'next/link';

interface DishModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  tableId?: string;
}

export default function DishModal({ dish, onClose, tableId }: DishModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const { addToCart } = useStore();

  if (!dish) return null;

  const handleAdd = () => {
    addToCart(dish, quantity, note);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-surface rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-outline-variant/30 animate-fadeIn relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface/80 backdrop-blur-md text-on-surface flex items-center justify-center hover:bg-surface-container transition-colors z-20"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        {/* Image Header */}
        <div className="h-60 w-full relative bg-surface-dim overflow-hidden">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          {dish.tag && (
            <span className="absolute bottom-3 left-3 bg-primary text-on-primary text-xs font-bold px-3 py-1 rounded-full shadow">
              {dish.tag}
            </span>
          )}
          {!dish.isAvailable && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
              <span className="bg-red-600 text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">
                Sedang Habis
              </span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-serif text-2xl font-bold text-on-surface">{dish.name}</h3>
            <span className="text-xl font-bold text-primary whitespace-nowrap ml-2">
              {dish.formattedPrice}
            </span>
          </div>

          <p className="text-on-surface-variant text-sm mb-5 leading-relaxed">{dish.desc}</p>

          {/* Highlights */}
          <div className="bg-surface-container-low p-3.5 rounded-xl mb-5 space-y-1.5 text-xs text-on-surface-variant">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[16px]">verified</span>
                Sertifikasi:
              </span>
              <span className="font-semibold text-on-surface">100% Halal Indonesia</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[16px]">restaurant</span>
                Porsi / Penyajian:
              </span>
              <span className="font-semibold text-on-surface">{dish.portion || 'Fresh Cooked'}</span>
            </div>
          </div>

          {/* If In Order Flow -> Allow Qty & Add to Cart */}
          {tableId ? (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-on-surface mb-1.5 block">
                  Catatan Khusus (Opsional):
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Sambal pisah, bumbu agak banyak, tidak pakai es..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex items-center gap-3">
                {/* Stepper */}
                <div className="flex items-center bg-surface-container rounded-xl p-1 border border-outline-variant/40">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface hover:bg-surface-container-high font-bold"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-on-surface">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface hover:bg-surface-container-high font-bold"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  disabled={!dish.isAvailable}
                  className="flex-1 bg-primary hover:bg-primary-container disabled:opacity-50 text-on-primary font-bold py-3 px-4 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                  <span>Tambah ke Pesanan • Rp {(dish.price * quantity).toLocaleString('id-ID')}</span>
                </button>
              </div>
            </div>
          ) : (
            /* If in Public Menu -> Provide Reservation Link & QR info */
            <div className="space-y-3">
              <div className="bg-surface-container-low p-2.5 rounded-xl border border-outline-variant/30 text-[11px] text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary text-[18px]">qr_code_scanner</span>
                <span>Untuk memesan saat berkunjung di restoran, scan QR Code pada meja Anda.</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={onClose}
                  className="bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold py-3 rounded-xl text-xs sm:text-sm text-center border border-outline-variant/40 transition-all"
                >
                  Tutup
                </button>
                <Link
                  href="/reservasi"
                  onClick={onClose}
                  className="bg-primary hover:bg-primary-container text-on-primary font-bold py-3 rounded-xl text-xs sm:text-sm text-center shadow-md transition-all flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                  <span>Reservasi Meja</span>
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
