'use client';

import React from 'react';

interface TimeSlotPickerProps {
  selectedSlot: string;
  onSelectSlot: (slot: string) => void;
  selectedDate: Date;
}

export default function TimeSlotPicker({ selectedSlot, onSelectSlot, selectedDate }: TimeSlotPickerProps) {
  const timeSlots = [
    { time: '11:00', label: '11:00 WIB', status: 'Tersedia', badgeColor: 'bg-emerald-100 text-emerald-800' },
    { time: '12:00', label: '12:00 WIB', status: 'Tersedia', badgeColor: 'bg-emerald-100 text-emerald-800' },
    { time: '12:30', label: '12:30 WIB', status: 'Hampir Penuh', badgeColor: 'bg-amber-100 text-amber-800' },
    { time: '13:00', label: '13:00 WIB', status: 'Tersedia', badgeColor: 'bg-emerald-100 text-emerald-800' },
    { time: '13:30', label: '13:30 WIB', status: 'Tersedia', badgeColor: 'bg-emerald-100 text-emerald-800' },
    { time: '17:30', label: '17:30 WIB', status: 'Tersedia', badgeColor: 'bg-emerald-100 text-emerald-800' },
    { time: '18:00', label: '18:00 WIB', status: 'Hampir Penuh', badgeColor: 'bg-amber-100 text-amber-800' },
    { time: '18:30', label: '18:30 WIB', status: 'Favorit', badgeColor: 'bg-primary/20 text-primary' },
    { time: '19:00', label: '19:00 WIB', status: 'Hampir Penuh', badgeColor: 'bg-amber-100 text-amber-800' },
    { time: '19:30', label: '19:30 WIB', status: 'Tersedia', badgeColor: 'bg-emerald-100 text-emerald-800' },
    { time: '20:00', label: '20:00 WIB', status: 'Tersedia', badgeColor: 'bg-emerald-100 text-emerald-800' },
    { time: '20:30', label: '20:30 WIB', status: 'Tersedia', badgeColor: 'bg-emerald-100 text-emerald-800' }
  ];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-on-surface flex items-center gap-1">
          <span className="material-symbols-outlined text-[16px] text-primary">schedule</span>
          <span>Pilih Jam Kedatangan</span>
        </label>
        <span className="text-[10px] text-on-surface-variant">Sesi 11:00 - 20:30</span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {timeSlots.map((slot) => {
          const isSelected = selectedSlot === slot.label || selectedSlot === slot.time;
          return (
            <button
              key={slot.time}
              type="button"
              onClick={() => onSelectSlot(slot.label)}
              className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                isSelected
                  ? 'bg-primary text-on-primary border-primary shadow-md scale-102 ring-2 ring-primary/30'
                  : 'bg-surface-container hover:bg-surface-container-high border-outline-variant/40 text-on-surface'
              }`}
            >
              <span className="text-xs font-bold">{slot.time}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                isSelected ? 'bg-white/20 text-white' : slot.badgeColor
              }`}>
                {slot.status}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
