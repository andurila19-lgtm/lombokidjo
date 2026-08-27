'use client';

import React, { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import DishModal from '@/components/DishModal';
import CartDrawer from '@/components/CartDrawer';
import OrderTrackerModal from '@/components/OrderTrackerModal';
import { useStore } from '@/context/StoreContext';
import { MenuItem, CategoryType, Order } from '@/lib/types';
import { formatRupiah } from '@/lib/initialData';

export default function TableOrderPage() {
  const params = useParams();
  const tableParam = Array.isArray(params.table) ? params.table[0] : (params.table as string) || 'meja-01';

  const { menuItems, getTableById, orders, addToCart, cartCount, cartTotal } = useStore();
  const table = getTableById(tableParam);

  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(null);

  // Filter active order ONLY for this specific scanned table
  const activeTableOrder = useMemo(() => {
    return orders.find(
      (o) => o.tableId === table.id && o.status !== 'Selesai'
    );
  }, [orders, table.id]);

  const categories: { key: CategoryType; label: string }[] = [
    { key: 'all', label: 'Semua' },
    { key: 'ayam', label: 'Ayam & Bebek' },
    { key: 'ikan', label: 'Ikan & Seafood' },
    { key: 'sapi', label: 'Sapi & Sup' },
    { key: 'sayuran', label: 'Sayuran' },
    { key: 'sambal', label: 'Penyet Sambal' },
    { key: 'minuman', label: 'Minuman' },
    { key: 'paket', label: 'Paket Nasi' },
  ];

  const filteredDishes = useMemo(() => {
    return menuItems.filter((dish) => {
      const matchCategory = selectedCategory === 'all' || dish.category === selectedCategory;
      const matchSearch =
        dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dish.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [menuItems, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-background text-on-background pb-28">
      
      {/* HEADER / SCANNED TABLE IDENTITY BAR */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-outline-variant/30 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2" title="Kembali ke Beranda">
              <img src="/logo.png" alt="Logo" className="h-9 w-9 object-contain rounded-full shadow-xs" />
              <div>
                <span className="font-serif font-bold text-base text-primary leading-none block">
                  Lombok Idjo
                </span>
                <span className="text-[10px] text-tertiary font-bold tracking-widest uppercase">
                  Madiun
                </span>
              </div>
            </Link>
          </div>

          {/* Locked Scanned Table Badge (No accidental swap) */}
          <div className="flex items-center gap-2">
            <div className="bg-primary text-on-primary px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs border border-primary-container">
              <span className="material-symbols-outlined text-[16px] text-primary-fixed">qr_code_2</span>
              <span className="text-xs font-bold">{table.name}</span>
            </div>
          </div>

        </div>

        {/* Scanned Table Notice */}
        <div className="px-4 py-1.5 bg-surface-container-low border-b border-outline-variant/20 text-[11px] text-on-surface-variant max-w-4xl mx-auto flex items-center justify-between">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
            <span>Terkoneksi Meja: <strong>{table.name}</strong> ({table.type})</span>
          </span>
          <span className="text-[10px] text-tertiary font-bold">QR Scanned Session</span>
        </div>

        {/* Search Bar */}
        <div className="px-4 py-2.5 max-w-4xl mx-auto">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
              search
            </span>
            <input
              type="text"
              placeholder="Cari masakan atau minuman untuk meja ini..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant p-1"
              >
                <span className="material-symbols-outlined text-[14px]">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-4 pb-2 max-w-4xl mx-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* ACTIVE TABLE ORDER TRACKER BANNER (Scoped to this table) */}
      {activeTableOrder && (
        <div className="max-w-4xl mx-auto px-4 pt-4">
          <div
            onClick={() => setActiveTrackingOrder(activeTableOrder)}
            className="bg-primary/10 border border-primary/30 p-3 rounded-2xl flex items-center justify-between gap-3 cursor-pointer hover:bg-primary/15 transition-all shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping"></span>
              <div>
                <div className="text-xs font-bold text-primary flex items-center gap-1">
                  <span>Pesanan Meja {table.name} Sedang Aktif:</span>
                  <span className="font-mono">#{activeTableOrder.id}</span>
                </div>
                <div className="text-[11px] text-on-surface-variant">
                  Status Dapur: <strong className="text-on-surface">{activeTableOrder.status}</strong> • Klik untuk rincian
                </div>
              </div>
            </div>
            <span className="material-symbols-outlined text-primary text-[20px]">
              chevron_right
            </span>
          </div>
        </div>
      )}

      {/* DISH CARDS LIST */}
      <main className="max-w-4xl mx-auto px-4 pt-4">
        {filteredDishes.length === 0 ? (
          <div className="py-20 text-center text-on-surface-variant space-y-2">
            <span className="material-symbols-outlined text-4xl text-outline-variant">search_off</span>
            <p className="text-xs">Tidak ada menu yang sesuai dengan pencarian Anda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filteredDishes.map((dish) => (
              <div
                key={dish.id}
                onClick={() => setSelectedDish(dish)}
                className="bg-surface p-3 rounded-2xl border border-outline-variant/30 shadow-xs hover:border-primary/50 transition-all flex gap-3 cursor-pointer group"
              >
                {/* Image */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-surface-dim shrink-0 relative">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  {dish.tag && (
                    <span className="absolute bottom-1 left-1 bg-primary text-on-primary text-[8px] font-bold px-1.5 py-0.5 rounded shadow">
                      {dish.tag}
                    </span>
                  )}
                  {!dish.isAvailable && (
                    <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                      <span className="text-[9px] font-bold text-white bg-red-600 px-1.5 py-0.5 rounded">
                        Habis
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <h3 className="font-serif font-bold text-sm text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                      {dish.name}
                    </h3>
                    <p className="text-[11px] text-on-surface-variant line-clamp-2 mt-0.5 leading-snug">
                      {dish.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-bold text-primary font-serif">
                      {dish.formattedPrice}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(dish);
                      }}
                      disabled={!dish.isAvailable}
                      className="bg-primary hover:bg-primary-container disabled:opacity-40 text-on-primary px-3 py-1 rounded-xl text-xs font-bold shadow-xs flex items-center gap-1 transition-all"
                    >
                      <span className="material-symbols-outlined text-[14px]">add</span>
                      <span>Pesan</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* FLOATING STICKY BOTTOM CART BAR */}
      {cartCount > 0 && (
        <div className="fixed bottom-3 left-4 right-4 z-40 max-w-lg mx-auto">
          <div
            onClick={() => setIsCartOpen(true)}
            className="bg-primary text-on-primary p-3 rounded-2xl shadow-2xl flex items-center justify-between gap-3 cursor-pointer hover:bg-primary-container transition-all hover:scale-101 border border-white/20"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-bold text-sm">
                {cartCount}
              </div>
              <div>
                <div className="text-xs font-bold">{table.name} • {cartCount} Item</div>
                <div className="text-[10px] text-primary-fixed">Klik untuk rincian & kirim pesanan</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-sm">{formatRupiah(cartTotal)}</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </div>
          </div>
        </div>
      )}

      {/* MODALS */}
      {selectedDish && (
        <DishModal
          dish={selectedDish}
          tableId={table.id}
          onClose={() => setSelectedDish(null)}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        table={table}
        onOrderSuccess={(newOrder) => {
          setActiveTrackingOrder(newOrder);
        }}
      />

      {activeTrackingOrder && (
        <OrderTrackerModal
          order={activeTrackingOrder}
          onClose={() => setActiveTrackingOrder(null)}
        />
      )}

    </div>
  );
}
