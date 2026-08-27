'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CalendarPicker from '@/components/CalendarPicker';
import TimeSlotPicker from '@/components/TimeSlotPicker';
import { useStore } from '@/context/StoreContext';
import { Reservation } from '@/lib/types';
import Link from 'next/link';

export default function ReservationPage() {
  const { createReservation } = useStore();

  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });

  const [timeSlot, setTimeSlot] = useState('18:30 WIB');
  const [guests, setGuests] = useState(4);
  const [area, setArea] = useState('Area Indoor (AC)');
  const [event, setEvent] = useState('Makan Bersama');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);

  const monthNamesIndo = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const dayNamesIndo = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  const formattedDateStr = `${dayNamesIndo[selectedDate.getDay()]}, ${selectedDate.getDate()} ${
    monthNamesIndo[selectedDate.getMonth()]
  } ${selectedDate.getFullYear()}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      alert('Mohon lengkapi nama dan nomor WhatsApp Anda.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate.getDate()).padStart(2, '0');
      const isoDate = `${year}-${month}-${day}`;

      const newRsv = createReservation({
        name: customerName.trim(),
        phone: customerPhone.trim(),
        date: isoDate,
        readableDate: formattedDateStr,
        time: timeSlot.replace(' WIB', ''),
        timeSlot: timeSlot,
        guests: guests,
        area: area,
        event: event,
        notes: notes.trim() || '-'
      });

      setIsSubmitting(false);
      setConfirmedReservation(newRsv);
    }, 600);
  };

  return (
    <>
      <Navbar />

      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
        
        {/* HEADER SECTION */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary font-serif italic block">
            [ Reservasi Meja & Acara ]
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-on-surface">
            Reservasi Meja Interaktif
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            Pilih tanggal pada kalender, tentukan slot waktu kedatangan, dan amankan tempat terbaik Anda di Lombok Idjo Madiun tanpa perlu menunggu lama.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Date & Time Pickers */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Calendar Date */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-on-surface flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-primary">calendar_month</span>
                  <span>1. Pilih Tanggal Santap</span>
                </label>
                <span className="text-xs font-bold text-primary">{formattedDateStr}</span>
              </div>
              <CalendarPicker
                selectedDate={selectedDate}
                onSelectDate={(d) => setSelectedDate(d)}
              />
            </div>

            {/* Step 2: Time Slots */}
            <div className="space-y-2 pt-2">
              <TimeSlotPicker
                selectedDate={selectedDate}
                selectedSlot={timeSlot}
                onSelectSlot={(slot) => setTimeSlot(slot)}
              />
            </div>

            {/* Step 3: Area Choice */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-primary">room_preferences</span>
                <span>2. Pilihan Suasana & Area</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { title: 'Area Indoor (AC)', desc: 'Sejuk & Nyaman', icon: 'ac_unit' },
                  { title: 'Ruang VIP Private', desc: 'Acara & Rapat', icon: 'meeting_room' },
                  { title: 'Semi-Outdoor / Gazebo', desc: 'Dekat Kolam Ikan', icon: 'deck' },
                ].map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setArea(item.title)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      area === item.title
                        ? 'bg-primary/10 border-primary ring-2 ring-primary/20 shadow-xs'
                        : 'bg-surface border-outline-variant/40 hover:bg-surface-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-primary text-[22px] mb-1 block">
                      {item.icon}
                    </span>
                    <div className="font-bold text-xs text-on-surface">{item.title}</div>
                    <div className="text-[10px] text-on-surface-variant">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Guest Count & Customer Details */}
          <div className="lg:col-span-5 bg-surface rounded-3xl p-6 border border-outline-variant/40 shadow-sm space-y-5">
            
            <div className="pb-3 border-b border-surface-container">
              <h3 className="font-serif font-bold text-lg text-on-surface">Data Pemesan</h3>
              <p className="text-xs text-on-surface-variant">Konfirmasi instan ke WhatsApp & Kasir</p>
            </div>

            {/* Guest Counter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface flex items-center justify-between">
                <span>Jumlah Tamu:</span>
                <span className="text-primary font-bold text-sm">{guests} Orang</span>
              </label>
              
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center font-bold text-on-surface hover:bg-surface-container-high"
                >
                  -
                </button>
                <div className="flex-1 bg-surface-container-low rounded-xl h-10 flex items-center justify-center font-bold text-sm text-on-surface">
                  {guests} Orang
                </div>
                <button
                  type="button"
                  onClick={() => setGuests(guests + 1)}
                  className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center font-bold text-on-surface hover:bg-surface-container-high"
                >
                  +
                </button>
              </div>

              {/* Quick Guest Chips */}
              <div className="flex gap-1.5 pt-1 overflow-x-auto no-scrollbar">
                {[2, 4, 6, 8, 12, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setGuests(num)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                      guests === num
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    {num} Pax
                  </button>
                ))}
              </div>
            </div>

            {/* Event Category */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-on-surface block">Jenis Acara</label>
              <select
                value={event}
                onChange={(e) => setEvent(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="Makan Bersama">Makan Bersama Keluarga / Teman</option>
                <option value="Ulang Tahun">Perayaan Ulang Tahun</option>
                <option value="Rapat / Bisnis">Rapat Kantor / Bisnis</option>
                <option value="Arisan / Kumpul">Arisan / Komunitas</option>
                <option value="Reuni / Rombongan">Reuni / Rombongan Bus</option>
              </select>
            </div>

            {/* Contact Inputs */}
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-on-surface block mb-1">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-on-surface block mb-1">No. WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: 0812-3456-7890"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-on-surface block mb-1">Catatan Tambahan (Opsional)</label>
                <textarea
                  rows={2}
                  placeholder="Contoh: Minta baby chair 1, meja non-smoking, bawa kue ultah..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Summary Box */}
            <div className="bg-surface-container-low p-3.5 rounded-2xl border border-outline-variant/30 space-y-1.5 text-xs text-on-surface-variant">
              <div className="flex justify-between">
                <span>Jadwal:</span>
                <span className="font-bold text-on-surface">{formattedDateStr}</span>
              </div>
              <div className="flex justify-between">
                <span>Waktu & Area:</span>
                <span className="font-bold text-on-surface">{timeSlot} • {area}</span>
              </div>
              <div className="flex justify-between">
                <span>Jumlah Tamu:</span>
                <span className="font-bold text-primary">{guests} Orang ({event})</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary-container disabled:opacity-50 text-on-primary font-bold py-3.5 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-101"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Mendaftarkan Reservasi...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[20px]">check_circle</span>
                  <span>Konfirmasi Reservasi Meja</span>
                </>
              )}
            </button>

            <p className="text-[10px] text-center text-on-surface-variant">
              Gratis reservasi. Tim kami akan menyiapkan meja sebelum Anda tiba.
            </p>

          </div>

        </form>

      </main>

      <Footer />

      {/* RESERVATION CONFIRMATION MODAL */}
      {confirmedReservation && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface rounded-3xl max-w-md w-full p-6 shadow-2xl border border-outline-variant/30 animate-fadeIn space-y-4">
            
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-3xl">verified</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-on-surface">
                Reservasi Berhasil Didaftarkan!
              </h3>
              <p className="text-xs text-on-surface-variant">
                Terima kasih, data reservasi Anda telah masuk ke sistem kami.
              </p>
            </div>

            {/* Booking Pass */}
            <div className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/40 space-y-2 text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-surface-container">
                <span className="text-on-surface-variant font-medium">Kode Reservasi:</span>
                <span className="font-mono text-sm font-bold text-primary">
                  {confirmedReservation.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Atas Nama:</span>
                <span className="font-bold text-on-surface">{confirmedReservation.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Jadwal:</span>
                <span className="font-bold text-on-surface">
                  {confirmedReservation.readableDate} • {confirmedReservation.timeSlot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Kapasitas & Area:</span>
                <span className="font-bold text-on-surface">
                  {confirmedReservation.guests} Orang ({confirmedReservation.area})
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <a
                href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                  `Halo Lombok Idjo Madiun, saya ingin mengonfirmasi reservasi meja:\n\n` +
                  `• Kode: ${confirmedReservation.id}\n` +
                  `• Nama: ${confirmedReservation.name}\n` +
                  `• Jadwal: ${confirmedReservation.readableDate} pukul ${confirmedReservation.timeSlot}\n` +
                  `• Tamu: ${confirmedReservation.guests} Orang\n` +
                  `• Area: ${confirmedReservation.area}\n` +
                  `• Catatan: ${confirmedReservation.notes}\n\n` +
                  `Terima kasih!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>Kirim Bukti Konfirmasi ke WhatsApp Restoran</span>
              </a>

              <button
                onClick={() => setConfirmedReservation(null)}
                className="w-full bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold py-2.5 rounded-xl text-xs transition-colors"
              >
                Selesai & Tutup
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
