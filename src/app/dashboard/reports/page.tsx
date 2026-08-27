'use client';

import React from 'react';
import { useStore } from '@/context/StoreContext';
import { formatRupiah } from '@/lib/initialData';

export default function DashboardReportsPage() {
  const { orders } = useStore();

  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  const totalSubtotal = orders.reduce((sum, o) => sum + o.subtotal, 0);
  const totalTax = orders.reduce((sum, o) => sum + o.tax, 0);

  // Calculate top items
  const itemMap: { [name: string]: { name: string; qty: number; revenue: number } } = {};
  orders.forEach((order) => {
    order.items.forEach((item) => {
      if (!itemMap[item.name]) {
        itemMap[item.name] = { name: item.name, qty: 0, revenue: 0 };
      }
      itemMap[item.name].qty += item.quantity;
      itemMap[item.name].revenue += item.price * item.quantity;
    });
  });

  const topItems = Object.values(itemMap).sort((a, b) => b.qty - a.qty);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface p-5 rounded-2xl border border-outline-variant/40 shadow-xs">
        <div>
          <h1 className="font-serif font-bold text-xl text-on-surface">
            Laporan Penjualan & Performa Menu
          </h1>
          <p className="text-xs text-on-surface-variant">
            Rekap transaksi pesanan dan menu terlaris hari ini
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="bg-primary hover:bg-primary-container text-on-primary font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xs transition-all"
        >
          <span className="material-symbols-outlined text-[16px]">print</span>
          <span>Cetak Laporan Penjualan</span>
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface rounded-2xl p-5 border border-outline-variant/40 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-on-surface-variant uppercase">
            Total Transaksi Masuk
          </span>
          <div className="font-serif text-2xl font-bold text-primary">
            {formatRupiah(totalSales)}
          </div>
          <span className="text-[10px] text-on-surface-variant">
            Penjualan kotor termasuk pajak
          </span>
        </div>

        <div className="bg-surface rounded-2xl p-5 border border-outline-variant/40 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-on-surface-variant uppercase">
            Subtotal Makanan & Minuman
          </span>
          <div className="font-serif text-2xl font-bold text-tertiary">
            {formatRupiah(totalSubtotal)}
          </div>
          <span className="text-[10px] text-on-surface-variant">
            Total omzet murni sebelum pajak
          </span>
        </div>

        <div className="bg-surface rounded-2xl p-5 border border-outline-variant/40 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-on-surface-variant uppercase">
            PB1 Pajak Restoran (10%)
          </span>
          <div className="font-serif text-2xl font-bold text-secondary">
            {formatRupiah(totalTax)}
          </div>
          <span className="text-[10px] text-on-surface-variant">
            Pajak daerah terkumpul
          </span>
        </div>
      </div>

      {/* TOP SELLING DISHES TABLE */}
      <div className="bg-surface rounded-2xl border border-outline-variant/40 p-5 shadow-xs space-y-4">
        <div className="pb-3 border-b border-surface-container">
          <h3 className="font-serif font-bold text-base text-on-surface">Peringkat Menu Paling Laris</h3>
          <p className="text-xs text-on-surface-variant">Berdasarkan kuantitas pesanan dine-in & QR order</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant font-bold uppercase text-[10px]">
              <tr>
                <th className="p-3">Peringkat</th>
                <th className="p-3">Nama Hidangan</th>
                <th className="p-3 text-center">Porsi Terjual</th>
                <th className="p-3 text-right">Total Pendapatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {topItems.map((it, idx) => (
                <tr key={it.name} className="hover:bg-surface-container-low/60">
                  <td className="p-3 font-bold text-primary">#{idx + 1}</td>
                  <td className="p-3 font-semibold text-on-surface">{it.name}</td>
                  <td className="p-3 text-center font-bold text-on-surface">
                    {it.qty} Porsi
                  </td>
                  <td className="p-3 text-right font-serif font-bold text-primary">
                    {formatRupiah(it.revenue)}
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
