'use client';

import React from 'react';
import { Order, OrderStatus } from '@/lib/types';
import { formatRupiah } from '@/lib/initialData';

interface OrderTrackerModalProps {
  order: Order | null;
  onClose: () => void;
}

export default function OrderTrackerModal({ order, onClose }: OrderTrackerModalProps) {
  if (!order) return null;

  const steps: { status: OrderStatus; title: string; desc: string; icon: string }[] = [
    { status: 'Menunggu', title: 'Pesanan Diterima Kasir', desc: 'Menunggu antrean verifikasi kitchen', icon: 'receipt_long' },
    { status: 'Diproses', title: 'Sedang Dimasak di Dapur', desc: 'Bumbu segar diuleg & dimasak hangat', icon: 'skillet' },
    { status: 'Siap', title: 'Siap Diantar ke Meja', desc: 'Pelayan sedang mengantar hidangan Anda', icon: 'room_service' },
    { status: 'Selesai', title: 'Selesai / Terbayar', desc: 'Terima kasih telah bersantap di Lombok Idjo', icon: 'check_circle' },
  ];

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'Menunggu': return 0;
      case 'Diproses': return 1;
      case 'Siap': return 2;
      case 'Selesai': return 3;
      default: return 0;
    }
  };

  const currentIndex = getStepIndex(order.status);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-surface rounded-3xl max-w-md w-full p-6 shadow-2xl border border-outline-variant/30 animate-fadeIn space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-container">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary animate-pulse"></span>
            <div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Status Pesanan Live</h3>
              <p className="text-xs text-on-surface-variant">{order.tableName} • {order.orderTime}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Order Identifier Banner */}
        <div className="bg-surface-container-low p-3.5 rounded-2xl border border-outline-variant/40 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-tertiary block tracking-wider">
              Nomor Pesanan:
            </span>
            <span className="font-mono text-sm font-bold text-on-surface">{order.id}</span>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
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

        {/* 4-Step Tracker */}
        <div className="space-y-3 py-2">
          {steps.map((step, idx) => {
            const isCompleted = idx < currentIndex;
            const isCurrent = idx === currentIndex;

            return (
              <div key={step.status} className="flex items-start gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                  isCompleted
                    ? 'bg-secondary text-on-secondary'
                    : isCurrent
                    ? 'bg-primary text-on-primary ring-4 ring-primary/20'
                    : 'bg-surface-container text-on-surface-variant'
                }`}>
                  <span className="material-symbols-outlined text-[16px]">
                    {isCompleted ? 'check' : step.icon}
                  </span>
                </div>
                <div className="flex-1">
                  <div className={`font-bold text-xs ${isCurrent ? 'text-primary' : 'text-on-surface'}`}>
                    {step.title}
                  </div>
                  <div className="text-[11px] text-on-surface-variant leading-tight">
                    {step.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ordered Items Summary */}
        <div className="bg-surface-container-lowest p-3 rounded-2xl border border-outline-variant/30 space-y-2 text-xs">
          <div className="font-bold text-on-surface flex justify-between">
            <span>Rincian Menu ({order.items.reduce((s, i) => s + i.quantity, 0)} item):</span>
            <span className="text-primary">{formatRupiah(order.total)}</span>
          </div>
          <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
            {order.items.map((it, idx) => (
              <div key={idx} className="flex justify-between text-on-surface-variant">
                <span>{it.quantity}x {it.name}</span>
                <span>{formatRupiah(it.price * it.quantity)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="pt-2 flex gap-2">
          <button
            onClick={onClose}
            className="w-full bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold py-2.5 rounded-xl text-xs transition-colors"
          >
            Tutup & Lanjut Pesan Menu Lain
          </button>
        </div>

      </div>
    </div>
  );
}
