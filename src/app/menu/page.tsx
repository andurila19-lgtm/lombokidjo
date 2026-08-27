'use client';

import React, { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DishModal from '@/components/DishModal';
import { useStore } from '@/context/StoreContext';
import { MenuItem, CategoryType } from '@/lib/types';
import Link from 'next/link';

export default function MenuPage() {
  const { menuItems } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const categories: { key: CategoryType; label: string }[] = [
    { key: 'all', label: 'Semua Menu' },
    { key: 'ayam', label: 'Ayam & Bebek' },
    { key: 'ikan', label: 'Ikan & Seafood' },
    { key: 'sapi', label: 'Sapi & Sup' },
    { key: 'sayuran', label: 'Sayuran Segar' },
    { key: 'sambal', label: 'Penyet & Sambal Uleg' },
    { key: 'minuman', label: 'Es, Jus & Jamu' },
    { key: 'paket', label: 'Paket Box & Nasi' },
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
    <>
      <Navbar />

      <main className="w-full pb-24">
        {/* PAGE HEADER */}
        <section className="w-full px-4 sm:px-6 lg:px-8 pt-10 pb-6 text-center max-w-4xl mx-auto">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary mb-1.5 block font-serif italic">
            [ Menoe Lombok Idjo ]
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-on-surface mb-3">
            Daftar Menu & Sajian Khas
          </h1>
          <p className="text-on-surface-variant text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
            Pilihan masakan autentik Nusantara dengan resep turun-temurun khas Lombok Idjo Madiun. Disajikan segar dengan bumbu rempah pilihan.
          </p>

          {/* Quick QR Ordering Promo Alert */}
          <div className="mt-6 p-3 bg-surface-container-low border border-outline-variant/40 rounded-2xl max-w-lg mx-auto flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-tertiary text-2xl">qr_code_scanner</span>
              <div>
                <div className="text-xs font-bold text-on-surface">Pemesanan di Meja (Dine-In)</div>
                <div className="text-[11px] text-on-surface-variant">Pindai QR Code di meja Anda untuk membuka menu dan memesan langsung.</div>
              </div>
            </div>
            <Link
              href="/order"
              className="bg-primary hover:bg-primary-container text-on-primary font-bold px-3 py-1.5 rounded-xl text-xs whitespace-nowrap shadow-xs flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">info</span>
              <span>Info QR</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="mt-4 max-w-md mx-auto relative">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
              search
            </span>
            <input
              type="text"
              placeholder="Cari hidangan (Ayam, Gurame, Buntut, Es Teler, Sambal)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-surface-container border border-outline-variant/50 text-on-surface text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface p-1"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
          </div>
        </section>

        {/* STICKY CATEGORY FILTER BAR */}
        <section className="sticky top-20 z-30 bg-background/95 backdrop-blur-md border-y border-outline-variant/30 py-3 px-4 shadow-xs">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm scale-102'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* DISH GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          {filteredDishes.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <span className="material-symbols-outlined text-5xl text-outline-variant">
                restaurant_menu
              </span>
              <h3 className="font-serif text-lg font-bold text-on-surface">Menu Tidak Ditemukan</h3>
              <p className="text-xs text-on-surface-variant">
                Tidak ada hidangan yang cocok dengan kata kunci &quot;{searchQuery}&quot;.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold shadow"
              >
                Reset Filter Menu
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDishes.map((dish) => (
                <div
                  key={dish.id}
                  onClick={() => setSelectedDish(dish)}
                  className="bg-surface rounded-2xl overflow-hidden border border-outline-variant/30 shadow-xs hover:shadow-card-lift transition-all duration-300 flex flex-col cursor-pointer group relative"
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
                    {!dish.isAvailable && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                          Sedang Habis
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-tertiary font-semibold mb-1">
                        <span>{dish.categoryLabel}</span>
                        {dish.portion && <span>{dish.portion}</span>}
                      </div>
                      <h3 className="font-serif font-bold text-base text-on-surface group-hover:text-primary transition-colors">
                        {dish.name}
                      </h3>
                      <p className="text-xs text-on-surface-variant line-clamp-2 mt-1 leading-relaxed">
                        {dish.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-outline-variant/30 flex items-center justify-between">
                      <span className="text-base font-bold text-primary font-serif">
                        {dish.formattedPrice}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDish(dish);
                        }}
                        className="text-xs font-semibold text-tertiary hover:text-primary flex items-center gap-0.5"
                      >
                        <span>Lihat & Pesan</span>
                        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />

      {/* Detail Modal */}
      {selectedDish && (
        <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
      )}
    </>
  );
}
