'use client';

import React, { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { Reservation, ReservationStatus } from '@/lib/types';

export default function DashboardReservationsPage() {
  const { reservations, updateReservationStatus, deleteReservation, createReservation } = useStore();
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [isWalkInModalOpen, setIsWalkInModalOpen] = useState(false);

  // Walk-in modal state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(4);
  const [area, setArea] = useState('Area Indoor (AC)');
  const [event, setEvent] = useState('Makan Bersama');
  const [time, setTime] = useState('18:00');
  const [notes, setNotes] = useState('');

  const filteredReservations = reservations.filter((r) => {
    return (
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleCreateWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const today = new Date();
    const isoDate = today.toISOString().split('T')[0];
    const readableDate = `${today.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][today.getMonth()]} ${today.getFullYear()}`;

    createReservation({
      name: name.trim(),
      phone: phone.trim() || '-',
      date: isoDate,
      readableDate: readableDate,
      time: time,
      timeSlot: `${time} WIB`,
      guests: Number(guests),
      area: area,
      event: event,
      status: 'Dikonfirmasi',
      notes: notes.trim() || 'Manual Walk-In Kasir'
    });

    setName('');
    setPhone('');
    setNotes('');
    setIsWalkInModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface p-5 rounded-2xl border border-outline-variant/40 shadow-xs">
        <div>
          <h1 className="font-serif font-bold text-xl text-on-surface">
            Buku & Manajemen Reservasi Tamu
          </h1>
          <p className="text-xs text-on-surface-variant">
            Daftar reservasi meja, ruang VIP, dan rombongan tamu
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="flex bg-surface-container rounded-xl p-1 border border-outline-variant/40">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 ${
                viewMode === 'table' ? 'bg-surface text-primary shadow-xs font-bold' : 'text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">table_rows</span>
              <span>Tabel</span>
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 ${
                viewMode === 'cards' ? 'bg-surface text-primary shadow-xs font-bold' : 'text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">grid_view</span>
              <span>Kartu</span>
            </button>
          </div>

          {/* Add Manual Walk-In */}
          <button
            onClick={() => setIsWalkInModalOpen(true)}
            className="bg-primary hover:bg-primary-container text-on-primary font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xs transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Input Tamu Manual</span>
          </button>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="relative max-w-md">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
          search
        </span>
        <input
          type="text"
          placeholder="Cari nama tamu, WhatsApp, area, kode RSV..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-surface border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
        />
      </div>

      {/* TABLE VIEW */}
      {viewMode === 'table' ? (
        <div className="bg-surface rounded-2xl border border-outline-variant/40 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3.5">Kode & Tamu</th>
                  <th className="p-3.5">Jadwal & Jam</th>
                  <th className="p-3.5">Tamu & Area</th>
                  <th className="p-3.5">Acara & Catatan</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container">
                {filteredReservations.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-on-surface-variant">
                      Tidak ada data reservasi yang cocok.
                    </td>
                  </tr>
                ) : (
                  filteredReservations.map((rsv) => (
                    <tr key={rsv.id} className="hover:bg-surface-container-low/60 transition-colors">
                      <td className="p-3.5">
                        <span className="font-mono text-[10px] text-tertiary block">#{rsv.id}</span>
                        <span className="font-bold text-on-surface">{rsv.name}</span>
                        <div className="text-[11px] text-on-surface-variant">{rsv.phone}</div>
                      </td>

                      <td className="p-3.5">
                        <span className="font-bold text-on-surface block">{rsv.readableDate}</span>
                        <span className="text-[11px] text-primary font-bold">{rsv.timeSlot}</span>
                      </td>

                      <td className="p-3.5">
                        <span className="font-bold text-primary">{rsv.guests} Orang</span>
                        <div className="text-[11px] text-on-surface-variant">{rsv.area}</div>
                      </td>

                      <td className="p-3.5 max-w-xs">
                        <span className="bg-surface-container px-2 py-0.5 rounded text-[10px] font-semibold text-on-surface inline-block mb-0.5">
                          {rsv.event}
                        </span>
                        <div className="text-[11px] text-on-surface-variant italic truncate">
                          {rsv.notes || '-'}
                        </div>
                      </td>

                      <td className="p-3.5">
                        <select
                          value={rsv.status}
                          onChange={(e) => updateReservationStatus(rsv.id, e.target.value as ReservationStatus)}
                          className={`px-2 py-1 rounded-lg text-xs font-bold border-0 cursor-pointer ${
                            rsv.status === 'Dikonfirmasi'
                              ? 'bg-green-100 text-green-800'
                              : rsv.status === 'Selesai'
                              ? 'bg-gray-200 text-gray-800'
                              : rsv.status === 'Dibatalkan'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          <option value="Menunggu">Menunggu</option>
                          <option value="Dikonfirmasi">Dikonfirmasi</option>
                          <option value="Selesai">Selesai</option>
                          <option value="Dibatalkan">Dibatalkan</option>
                        </select>
                      </td>

                      <td className="p-3.5 text-right space-x-1">
                        <a
                          href={`https://wa.me/${rsv.phone.replace(/[^0-9]/g, '')}?text=Halo%20${encodeURIComponent(rsv.name)},%20kami%20dari%20Lombok%20Idjo%20Madiun%20mengenai%20reservasi%20meja%20Anda.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-green-700 hover:bg-green-50 rounded-lg inline-block"
                          title="Chat WhatsApp"
                        >
                          <span className="material-symbols-outlined text-[18px]">chat</span>
                        </a>
                        <button
                          onClick={() => {
                            if (confirm(`Hapus reservasi ${rsv.name}?`)) {
                              deleteReservation(rsv.id);
                            }
                          }}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg inline-block"
                          title="Hapus"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* CARDS VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredReservations.map((rsv) => (
            <div
              key={rsv.id}
              className="bg-surface rounded-2xl border border-outline-variant/40 p-4 shadow-xs space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-surface-container">
                  <div>
                    <span className="font-mono text-[10px] text-tertiary">#{rsv.id}</span>
                    <h3 className="font-bold text-sm text-on-surface">{rsv.name}</h3>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    rsv.status === 'Dikonfirmasi'
                      ? 'bg-green-100 text-green-800'
                      : rsv.status === 'Selesai'
                      ? 'bg-gray-200 text-gray-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {rsv.status}
                  </span>
                </div>

                <div className="space-y-1 text-xs text-on-surface-variant">
                  <div className="flex justify-between">
                    <span>Jadwal:</span>
                    <strong className="text-on-surface">{rsv.readableDate} ({rsv.timeSlot})</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Tamu:</span>
                    <strong className="text-primary">{rsv.guests} Orang ({rsv.area})</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>WhatsApp:</span>
                    <span>{rsv.phone}</span>
                  </div>
                </div>

                {rsv.notes && rsv.notes !== '-' && (
                  <div className="text-[11px] text-tertiary bg-tertiary/10 p-2 rounded-lg italic">
                    Catatan: {rsv.notes}
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-surface-container flex gap-2">
                <button
                  onClick={() => updateReservationStatus(rsv.id, 'Dikonfirmasi')}
                  className="flex-1 bg-primary hover:bg-primary-container text-on-primary font-bold py-1.5 rounded-xl text-xs"
                >
                  Konfirmasi Meja
                </button>
                <button
                  onClick={() => updateReservationStatus(rsv.id, 'Selesai')}
                  className="bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold px-3 py-1.5 rounded-xl text-xs"
                >
                  Selesai
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* WALK-IN MODAL */}
      {isWalkInModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface rounded-3xl max-w-md w-full p-6 shadow-2xl border border-outline-variant/30 animate-fadeIn space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <h3 className="font-serif font-bold text-lg text-on-surface">Input Tamu Reservasi Walk-In</h3>
              <button
                onClick={() => setIsWalkInModalOpen(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateWalkIn} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-on-surface block mb-1">Nama Tamu *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ibu Maya"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-on-surface block mb-1">WhatsApp</label>
                  <input
                    type="tel"
                    placeholder="0812-xxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="font-bold text-on-surface block mb-1">Jam Kedatangan</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-on-surface block mb-1">Jumlah Tamu</label>
                  <input
                    type="number"
                    min="1"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="font-bold text-on-surface block mb-1">Pilihan Area</label>
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Area Indoor (AC)">Area Indoor (AC)</option>
                    <option value="Ruang VIP Private">Ruang VIP Private</option>
                    <option value="Semi-Outdoor / Gazebo">Gazebo Kolam</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-on-surface block mb-1">Catatan Tambahan</label>
                <input
                  type="text"
                  placeholder="Contoh: Meja 05 disiapkan"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary-container text-on-primary font-bold py-2.5 rounded-xl text-xs shadow-md"
                >
                  Simpan Reservasi
                </button>
                <button
                  type="button"
                  onClick={() => setIsWalkInModalOpen(false)}
                  className="bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold px-4 py-2.5 rounded-xl text-xs"
                >
                  Batal
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
