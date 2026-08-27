'use client';

import React, { useState } from 'react';

interface CalendarPickerProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
}

export default function CalendarPicker({ selectedDate, onSelectDate }: CalendarPickerProps) {
  const [currentMonth, setCurrentMonth] = useState(selectedDate.getMonth());
  const [currentYear, setCurrentYear] = useState(selectedDate.getFullYear());

  const monthNamesIndo = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const dayHeaders = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Month navigation
  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // Build grid days
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

  const days: { date: Date; isCurrentMonth: boolean; isPast: boolean; isSelected: boolean; isToday: boolean }[] = [];

  // Previous month trailing days
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const d = new Date(currentYear, currentMonth - 1, daysInPrevMonth - i);
    d.setHours(0, 0, 0, 0);
    days.push({
      date: d,
      isCurrentMonth: false,
      isPast: d < today,
      isSelected: false,
      isToday: false
    });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(currentYear, currentMonth, day);
    d.setHours(0, 0, 0, 0);
    const isSel = (
      d.getDate() === selectedDate.getDate() &&
      d.getMonth() === selectedDate.getMonth() &&
      d.getFullYear() === selectedDate.getFullYear()
    );
    const isTod = (
      d.getDate() === today.getDate() &&
      d.getMonth() === today.getMonth() &&
      d.getFullYear() === today.getFullYear()
    );

    days.push({
      date: d,
      isCurrentMonth: true,
      isPast: d < today,
      isSelected: isSel,
      isToday: isTod
    });
  }

  // Next month leading days to complete grid (up to 35 or 42)
  const remaining = (7 - (days.length % 7)) % 7;
  for (let j = 1; j <= remaining; j++) {
    const d = new Date(currentYear, currentMonth + 1, j);
    d.setHours(0, 0, 0, 0);
    days.push({
      date: d,
      isCurrentMonth: false,
      isPast: false,
      isSelected: false,
      isToday: false
    });
  }

  return (
    <div className="bg-surface rounded-2xl p-4 border border-outline-variant/40 shadow-xs select-none">
      
      {/* Month & Year Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-serif font-bold text-base text-on-surface">
            {monthNamesIndo[currentMonth]} {currentYear}
          </h4>
          <span className="text-[11px] text-tertiary font-medium">
            Pilih tanggal reservasi santap
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={prevMonth}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </button>
          <button
            type="button"
            onClick={nextMonth}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {dayHeaders.map((dh, i) => (
          <span
            key={dh}
            className={`text-[11px] font-bold ${
              i === 0 ? 'text-red-500' : 'text-on-surface-variant'
            }`}
          >
            {dh}
          </span>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((item, index) => {
          const { date, isCurrentMonth, isPast, isSelected, isToday } = item;

          if (isPast) {
            return (
              <div
                key={index}
                className="h-10 rounded-xl flex items-center justify-center text-xs text-outline-variant/50 cursor-not-allowed opacity-40"
              >
                {date.getDate()}
              </div>
            );
          }

          return (
            <button
              key={index}
              type="button"
              onClick={() => onSelectDate(date)}
              className={`h-10 rounded-xl flex flex-col items-center justify-center text-xs font-semibold transition-all relative ${
                isSelected
                  ? 'bg-primary text-on-primary font-bold shadow-md scale-105 ring-2 ring-primary/30'
                  : isCurrentMonth
                  ? 'text-on-surface hover:bg-surface-container hover:text-primary'
                  : 'text-on-surface-variant/40 hover:bg-surface-container'
              }`}
            >
              <span>{date.getDate()}</span>
              {isToday && !isSelected && (
                <span className="w-1.5 h-1.5 rounded-full bg-secondary -mt-0.5"></span>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend Footer */}
      <div className="mt-3 pt-3 border-t border-outline-variant/30 flex items-center justify-between text-[10px] text-on-surface-variant">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block"></span>
          <span>Dipilih</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-secondary inline-block"></span>
          <span>Hari Ini</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-surface-container border border-outline-variant inline-block"></span>
          <span>Tersedia</span>
        </div>
      </div>

    </div>
  );
}
