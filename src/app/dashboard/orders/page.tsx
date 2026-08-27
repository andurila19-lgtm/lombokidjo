'use client';

import React, { useState, useMemo } from 'react';
import { useStore } from '@/context/StoreContext';
import { Order, OrderStatus } from '@/lib/types';
import { formatRupiah } from '@/lib/initialData';
import ReceiptModal from '@/components/ReceiptModal';

export default function DashboardOrdersPage() {
  const { orders, updateOrderStatus, deleteOrder } = useStore();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState<Order | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchFilter = filterStatus === 'all' || order.status === filterStatus;
      const matchSearch =
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.tableName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [orders, filterStatus, searchQuery]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* HEADER & CONTROLS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface p-5 rounded-2xl border border-outline-variant/40 shadow-xs">
        <div>
          <h1 className="font-serif font-bold text-xl text-on-surface">
            Kasir POS & Live Kitchen Orders
          </h1>
          <p className="text-xs text-on-surface-variant">
            Pesanan real-time dari customer di meja restoran
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-xs w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
            search
          </span>
          <input
            type="text"
            placeholder="Cari order, meja, atau pemesan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { key: 'all', label: 'Semua Pesanan', count: orders.length },
          { key: 'Menunggu', label: 'Menunggu', count: orders.filter(o => o.status === 'Menunggu').length, badgeColor: 'bg-primary text-on-primary' },
          { key: 'Diproses', label: 'Diproses Dapur', count: orders.filter(o => o.status === 'Diproses').length, badgeColor: 'bg-amber-500 text-white' },
          { key: 'Siap', label: 'Siap Diantar', count: orders.filter(o => o.status === 'Siap').length, badgeColor: 'bg-emerald-600 text-white' },
          { key: 'Selesai', label: 'Selesai / Terbayar', count: orders.filter(o => o.status === 'Selesai').length, badgeColor: 'bg-gray-600 text-white' },
        ].map((tab) => {
          const isSelected = filterStatus === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setFilterStatus(tab.key)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                isSelected
                  ? 'bg-primary text-on-primary shadow-xs font-bold'
                  : 'bg-surface text-on-surface-variant hover:bg-surface-container border border-outline-variant/30'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                isSelected ? 'bg-white/20 text-white' : tab.badgeColor || 'bg-surface-container text-on-surface'
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ORDERS CARDS GRID */}
      {filteredOrders.length === 0 ? (
        <div className="bg-surface rounded-2xl p-16 text-center text-on-surface-variant space-y-2 border border-outline-variant/30">
          <span className="material-symbols-outlined text-4xl text-outline-variant">receipt_long</span>
          <p className="text-xs">Tidak ada pesanan dengan filter saat ini.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-surface rounded-2xl border border-outline-variant/40 p-4 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all"
            >
              {/* Card Header */}
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-surface-container">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-on-surface">{order.tableName}</span>
                      <span className="font-mono text-xs text-tertiary">#{order.id}</span>
                    </div>
                    <span className="text-[11px] text-on-surface-variant">
                      {order.customerName} • {order.orderTime}
                    </span>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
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

                {/* Items List */}
                <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant/30 space-y-1.5 text-xs">
                  {order.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-on-surface">{it.quantity}x {it.name}</span>
                        {it.note && (
                          <div className="text-[10px] text-tertiary italic pl-2">• {it.note}</div>
                        )}
                      </div>
                      <span className="text-on-surface-variant font-medium">
                        {formatRupiah(it.price * it.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Order Notes (if any) */}
                {order.notes && order.notes !== '-' && (
                  <div className="text-[11px] text-tertiary bg-tertiary/10 p-2 rounded-lg italic flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">comment</span>
                    <span>{order.notes}</span>
                  </div>
                )}
              </div>

              {/* Card Footer: Totals & Action Buttons */}
              <div className="space-y-3 pt-2 border-t border-surface-container">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-on-surface-variant">Total Tagihan:</span>
                  <span className="font-serif font-bold text-base text-primary">
                    {formatRupiah(order.total)}
                  </span>
                </div>

                {/* Status Trigger Action Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  {order.status === 'Menunggu' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'Diproses')}
                      className="col-span-2 bg-primary hover:bg-primary-container text-on-primary font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1 shadow-xs"
                    >
                      <span className="material-symbols-outlined text-[16px]">skillet</span>
                      <span>Terima & Masak di Dapur</span>
                    </button>
                  )}

                  {order.status === 'Diproses' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'Siap')}
                      className="col-span-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1 shadow-xs"
                    >
                      <span className="material-symbols-outlined text-[16px]">room_service</span>
                      <span>Tandai Siap Diantar ke Meja</span>
                    </button>
                  )}

                  {order.status === 'Siap' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'Selesai')}
                      className="col-span-2 bg-[#245a27] hover:bg-[#1b431e] text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1 shadow-xs"
                    >
                      <span className="material-symbols-outlined text-[16px]">check_circle</span>
                      <span>Kasir: Selesaikan & Bayar</span>
                    </button>
                  )}

                  {/* Print Receipt / Struk */}
                  <button
                    onClick={() => setSelectedReceiptOrder(order)}
                    className="bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold py-2 rounded-xl text-xs flex items-center justify-center gap-1 border border-outline-variant/40"
                  >
                    <span className="material-symbols-outlined text-[16px]">receipt</span>
                    <span>Cetak Struk</span>
                  </button>

                  {/* Delete / Cancel order */}
                  <button
                    onClick={() => {
                      if (confirm(`Batalkan / hapus pesanan ${order.id}?`)) {
                        deleteOrder(order.id);
                      }
                    }}
                    className="bg-surface-container hover:bg-red-50 text-red-600 font-semibold py-2 rounded-xl text-xs flex items-center justify-center gap-1 border border-outline-variant/40"
                  >
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                    <span>Hapus</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Struk Modal */}
      {selectedReceiptOrder && (
        <ReceiptModal
          order={selectedReceiptOrder}
          onClose={() => setSelectedReceiptOrder(null)}
        />
      )}

    </div>
  );
}
