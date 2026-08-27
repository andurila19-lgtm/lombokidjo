'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { formatRupiah } from '@/lib/initialData';

export default function DashboardOverviewPage() {
  const { orders, reservations, tables, menuItems } = useStore();

  const totalOmzet = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrders = orders.filter((o) => o.status === 'Menunggu' || o.status === 'Diproses');
  const finishedOrders = orders.filter((o) => o.status === 'Selesai');
  const occupiedTables = tables.filter((t) => t.status === 'occupied').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* 4 TOP METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Total Omzet */}
        <div className="bg-surface rounded-2xl p-5 border border-outline-variant/40 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Total Omzet Hari Ini
            </span>
            <div className="font-serif text-2xl font-bold text-primary">
              {formatRupiah(totalOmzet)}
            </div>
            <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span>Dari {orders.length} transaksi meja</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">payments</span>
          </div>
        </div>

        {/* Card 2: Active Orders */}
        <div className="bg-surface rounded-2xl p-5 border border-outline-variant/40 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Pesanan Aktif (Dapur)
            </span>
            <div className="font-serif text-2xl font-bold text-tertiary">
              {activeOrders.length} Pesanan
            </div>
            <div className="text-[10px] text-on-surface-variant">
              {finishedOrders.length} pesanan telah selesai
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-tertiary/10 text-tertiary flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">soup_kitchen</span>
          </div>
        </div>

        {/* Card 3: Reservations */}
        <div className="bg-surface rounded-2xl p-5 border border-outline-variant/40 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Buku Reservasi Tamu
            </span>
            <div className="font-serif text-2xl font-bold text-secondary">
              {reservations.length} Jadwal
            </div>
            <div className="text-[10px] text-on-surface-variant">
              {reservations.reduce((sum, r) => sum + r.guests, 0)} total tamu terdaftar
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">event_seat</span>
          </div>
        </div>

        {/* Card 4: Table Occupancy */}
        <div className="bg-surface rounded-2xl p-5 border border-outline-variant/40 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Okupansi Meja
            </span>
            <div className="font-serif text-2xl font-bold text-on-surface">
              {occupiedTables} / {tables.length} Terisi
            </div>
            <div className="text-[10px] text-on-surface-variant">
              {tables.length - occupiedTables} meja siap digunakan
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-surface-container text-on-surface-variant flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">table_restaurant</span>
          </div>
        </div>

      </div>

      {/* 2 COLUMN CONTENT: RECENT LIVE ORDERS & UPCOMING RESERVATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Recent Orders Feed */}
        <div className="lg:col-span-7 bg-surface rounded-2xl p-5 border border-outline-variant/40 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-surface-container">
            <div>
              <h3 className="font-serif font-bold text-base text-on-surface">Pesanan Terbaru Masuk</h3>
              <p className="text-xs text-on-surface-variant">Live feed QR ordering dari meja pelanggan</p>
            </div>
            <Link
              href="/dashboard/orders"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>Buka POS Kasir</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <div className="space-y-3">
            {orders.slice(0, 4).map((order) => (
              <div
                key={order.id}
                className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-between gap-3 hover:border-primary/40 transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-on-surface truncate">
                      {order.tableName} • {order.customerName}
                    </span>
                    <span className="font-mono text-[10px] text-tertiary">#{order.id}</span>
                  </div>
                  <div className="text-[11px] text-on-surface-variant truncate">
                    {order.items.map((it) => `${it.quantity}x ${it.name}`).join(', ')}
                  </div>
                  <div className="text-[10px] text-on-surface-variant">
                    {order.orderTime} • {formatRupiah(order.total)}
                  </div>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                  order.status === 'Selesai'
                    ? 'bg-green-100 text-green-800'
                    : order.status === 'Siap'
                    ? 'bg-emerald-100 text-emerald-800'
                    : order.status === 'Diproses'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-primary text-on-primary animate-pulse'
                }`}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Upcoming Reservations */}
        <div className="lg:col-span-5 bg-surface rounded-2xl p-5 border border-outline-variant/40 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-surface-container">
            <div>
              <h3 className="font-serif font-bold text-base text-on-surface">Jadwal Reservasi Tamu</h3>
              <p className="text-xs text-on-surface-variant">Daftar tamu yang akan berkunjung</p>
            </div>
            <Link
              href="/dashboard/reservations"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>Kelola</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <div className="space-y-3">
            {reservations.slice(0, 4).map((rsv) => (
              <div
                key={rsv.id}
                className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/30 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-on-surface">{rsv.name}</span>
                  <span className="font-mono text-[10px] text-tertiary">#{rsv.id}</span>
                </div>
                <div className="text-[11px] text-on-surface-variant flex items-center justify-between">
                  <span>{rsv.readableDate} • {rsv.timeSlot}</span>
                  <strong className="text-primary">{rsv.guests} Orang</strong>
                </div>
                <div className="text-[10px] text-tertiary font-medium">{rsv.area} ({rsv.event})</div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
