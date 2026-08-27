'use client';

import React, { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { Table, TableStatus } from '@/lib/types';
import TableQrModal from '@/components/TableQrModal';
import Link from 'next/link';

export default function DashboardTablesPage() {
  const { tables, updateTableStatus, orders } = useStore();
  const [selectedTableForQr, setSelectedTableForQr] = useState<Table | null>(null);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface p-5 rounded-2xl border border-outline-variant/40 shadow-xs">
        <div>
          <h1 className="font-serif font-bold text-xl text-on-surface">
            Manajemen Meja & QR Code Generator
          </h1>
          <p className="text-xs text-on-surface-variant">
            Generate standing tent card QR Code meja siap cetak dan pantau status okupansi tamu
          </p>
        </div>

        <div className="text-xs bg-surface-container px-3 py-1.5 rounded-xl border border-outline-variant/40">
          Total Meja: <strong>{tables.length}</strong> • Terisi:{' '}
          <strong className="text-amber-600">
            {tables.filter((t) => t.status === 'occupied').length}
          </strong>
        </div>
      </div>

      {/* TABLES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tables.map((table) => {
          const currentOrder = orders.find((o) => o.id === table.currentOrder && o.status !== 'Selesai');

          return (
            <div
              key={table.id}
              className="bg-surface rounded-2xl border border-outline-variant/40 p-4 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-surface-container">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                      {table.number}
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-sm text-on-surface">{table.name}</h3>
                      <p className="text-[11px] text-on-surface-variant">{table.type}</p>
                    </div>
                  </div>

                  <select
                    value={table.status}
                    onChange={(e) => updateTableStatus(table.id, e.target.value as TableStatus)}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border-0 cursor-pointer ${
                      table.status === 'occupied'
                        ? 'bg-amber-100 text-amber-800'
                        : table.status === 'reserved'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    <option value="available">Tersedia</option>
                    <option value="occupied">Ada Tamu</option>
                    <option value="reserved">Direservasi</option>
                  </select>
                </div>

                <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant/30 space-y-1 text-xs">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Kapasitas Kursi:</span>
                    <strong className="text-on-surface">{table.capacity} Orang</strong>
                  </div>
                  {currentOrder ? (
                    <div className="flex justify-between text-primary font-semibold pt-1 border-t border-surface-container">
                      <span>Order Aktif:</span>
                      <span>{currentOrder.id} ({currentOrder.status})</span>
                    </div>
                  ) : (
                    <div className="text-[11px] text-on-surface-variant/80 italic">
                      Tidak ada pesanan aktif
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-surface-container">
                <button
                  onClick={() => setSelectedTableForQr(table)}
                  className="bg-primary hover:bg-primary-container text-on-primary font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1 shadow-xs"
                >
                  <span className="material-symbols-outlined text-[16px]">qr_code_2</span>
                  <span>Lihat QR</span>
                </button>

                <Link
                  href={`/order/${table.id}`}
                  target="_blank"
                  className="bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold py-2 rounded-xl text-xs flex items-center justify-center gap-1 border border-outline-variant/40 text-center"
                >
                  <span className="material-symbols-outlined text-[16px] text-tertiary">open_in_new</span>
                  <span>Tes Pesan</span>
                </Link>
              </div>

            </div>
          );
        })}
      </div>

      {/* QR Tent Card Modal */}
      {selectedTableForQr && (
        <TableQrModal
          table={selectedTableForQr}
          onClose={() => setSelectedTableForQr(null)}
        />
      )}

    </div>
  );
}
