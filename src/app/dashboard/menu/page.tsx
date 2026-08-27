'use client';

import React, { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { formatRupiah } from '@/lib/initialData';

export default function DashboardMenuPage() {
  const { menuItems, toggleMenuAvailability } = useStore();
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = menuItems.filter((m) => {
    const matchCat = filterCategory === 'all' || m.category === filterCategory;
    const matchSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface p-5 rounded-2xl border border-outline-variant/40 shadow-xs">
        <div>
          <h1 className="font-serif font-bold text-xl text-on-surface">
            Kelola Ketersediaan & Stok Menu Digital
          </h1>
          <p className="text-xs text-on-surface-variant">
            Perubahan stok langsung ter-update secara real-time di HP pelanggan saat scan QR meja
          </p>
        </div>

        <div className="text-xs bg-surface-container px-3 py-1.5 rounded-xl border border-outline-variant/40">
          Total: <strong>{menuItems.length} Menu</strong> • Habis:{' '}
          <strong className="text-red-600">
            {menuItems.filter((m) => !m.isAvailable).length}
          </strong>
        </div>
      </div>

      {/* CONTROLS */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
            search
          </span>
          <input
            type="text"
            placeholder="Cari hidangan untuk toggle stok..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-surface border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {[
            { key: 'all', label: 'Semua' },
            { key: 'ayam', label: 'Ayam & Bebek' },
            { key: 'ikan', label: 'Ikan' },
            { key: 'sapi', label: 'Sapi' },
            { key: 'sayuran', label: 'Sayuran' },
            { key: 'sambal', label: 'Sambal' },
            { key: 'minuman', label: 'Minuman' },
            { key: 'paket', label: 'Paket Box' },
          ].map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilterCategory(cat.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filterCategory === cat.key
                  ? 'bg-primary text-on-primary font-bold shadow-xs'
                  : 'bg-surface text-on-surface-variant hover:bg-surface-container border border-outline-variant/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* MENU ITEMS TABLE */}
      <div className="bg-surface rounded-2xl border border-outline-variant/40 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Foto & Hidangan</th>
                <th className="p-3.5">Kategori & Porsi</th>
                <th className="p-3.5">Harga</th>
                <th className="p-3.5">Status Stok</th>
                <th className="p-3.5 text-right">Aksi Saklar Stok</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="p-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-surface-dim shrink-0 relative">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        {!item.isAvailable && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <span className="text-[8px] font-bold text-white bg-red-600 px-1 rounded">
                              OFF
                            </span>
                          </div>
                        )}
                      </div>
                      <div>
                        <span className="font-bold text-on-surface block text-xs">{item.name}</span>
                        <span className="text-[11px] text-on-surface-variant line-clamp-1">{item.desc}</span>
                      </div>
                    </div>
                  </td>

                  <td className="p-3.5">
                    <span className="font-semibold text-on-surface">{item.categoryLabel}</span>
                    <div className="text-[11px] text-on-surface-variant">{item.portion || '-'}</div>
                  </td>

                  <td className="p-3.5">
                    <span className="font-bold text-primary font-serif">{formatRupiah(item.price)}</span>
                  </td>

                  <td className="p-3.5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      item.isAvailable
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {item.isAvailable ? 'Tersedia' : 'Habis (Sold Out)'}
                    </span>
                  </td>

                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => toggleMenuAvailability(item.id)}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer shadow-xs ${
                        item.isAvailable
                          ? 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {item.isAvailable ? 'Tandai Habis' : 'Aktifkan Stok'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
