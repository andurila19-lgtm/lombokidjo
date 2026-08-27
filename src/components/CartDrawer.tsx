'use client';

import React, { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { Table, Order } from '@/lib/types';
import { formatRupiah } from '@/lib/initialData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  table: Table;
  onOrderSuccess: (order: Order) => void;
}

export default function CartDrawer({ isOpen, onClose, table, onOrderSuccess }: CartDrawerProps) {
  const { cart, updateCartQuantity, removeFromCart, clearCart, cartSubtotal, cartTax, cartTotal, createOrder } = useStore();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerName.trim()) {
      alert('Mohon masukkan nama pemesan.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const newOrder = createOrder({
        tableId: table.id,
        tableName: table.name,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        notes: orderNotes.trim() || '-',
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          note: item.note || ''
        })),
        subtotal: cartSubtotal,
        tax: cartTax,
        total: cartTotal
      });

      clearCart();
      setIsSubmitting(false);
      onClose();
      onOrderSuccess(newOrder);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-surface w-full max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[92vh] flex flex-col shadow-2xl border border-outline-variant/30 animate-slideUp overflow-hidden">
        
        {/* Drawer Header */}
        <div className="p-4 border-b border-surface-container flex items-center justify-between bg-surface-container-low">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">shopping_bag</span>
            <div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Pesanan {table.name}</h3>
              <span className="text-[11px] text-on-surface-variant">
                {cart.length} macam menu terpilih
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-surface-container">
          {cart.length === 0 ? (
            <div className="py-12 text-center text-on-surface-variant space-y-2">
              <span className="material-symbols-outlined text-4xl text-outline-variant">
                remove_shopping_cart
              </span>
              <p className="text-sm">Keranjang pesanan Anda masih kosong.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.id}-${item.note}`} className="pt-3 first:pt-0 flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-on-surface truncate">{item.name}</div>
                  <div className="text-xs text-primary font-bold">{formatRupiah(item.price)}</div>
                  {item.note && (
                    <div className="text-[11px] text-tertiary italic flex items-center gap-1 mt-0.5">
                      <span className="material-symbols-outlined text-[12px]">edit_note</span>
                      <span>{item.note}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center bg-surface-container rounded-lg p-0.5 border border-outline-variant/40">
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold hover:bg-surface-container-high"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold hover:bg-surface-container-high"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-on-surface-variant hover:text-red-600 p-1"
                    title="Hapus"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Customer Form & Checkout */}
        {cart.length > 0 && (
          <form onSubmit={handleCheckout} className="p-4 bg-surface-container-low border-t border-surface-container space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-on-surface block mb-1">
                  Nama Pemesan *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Pak Budi"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface border border-outline-variant/50 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-on-surface block mb-1">
                  No. WhatsApp (Opsional)
                </label>
                <input
                  type="tel"
                  placeholder="0812-xxxx-xxxx"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface border border-outline-variant/50 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-on-surface block mb-1">
                Catatan Meja / Permintaan
              </label>
              <input
                type="text"
                placeholder="Contoh: Tambah piring kecil 3, jangan terlalu pedas..."
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-surface border border-outline-variant/50 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Price Calculations */}
            <div className="bg-surface p-3 rounded-xl border border-outline-variant/40 space-y-1 text-xs">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal:</span>
                <span>{formatRupiah(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>PB1 Restoran (10%):</span>
                <span>{formatRupiah(cartTax)}</span>
              </div>
              <div className="flex justify-between font-bold text-on-surface pt-1 border-t border-surface-container text-sm">
                <span>Total Pembayaran:</span>
                <span className="text-primary font-serif font-bold text-base">
                  {formatRupiah(cartTotal)}
                </span>
              </div>
            </div>

            {/* Action CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary-container disabled:opacity-50 text-on-primary font-bold py-3 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Mengirim Pesanan ke Dapur...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">send</span>
                  <span>Kirim Pesanan Sekarang • {formatRupiah(cartTotal)}</span>
                </>
              )}
            </button>
            <p className="text-[10px] text-center text-on-surface-variant">
              Bayar langsung di kasir saat santap selesai atau tunjukkan nomor pesanan.
            </p>
          </form>
        )}

      </div>
    </div>
  );
}
