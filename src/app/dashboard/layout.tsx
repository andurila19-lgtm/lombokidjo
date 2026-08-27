'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/context/StoreContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { orders, reservations, resetAllData } = useStore();
  const [timeStr, setTimeStr] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(
          now.getSeconds()
        ).padStart(2, '0')} WIB`
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const pendingOrdersCount = orders.filter(
    (o) => o.status === 'Menunggu' || o.status === 'Diproses'
  ).length;

  const navItems = [
    { name: 'Ringkasan & Metrik', href: '/dashboard', icon: 'dashboard' },
    { name: 'Kasir & Live Order', href: '/dashboard/orders', icon: 'point_of_sale', badge: pendingOrdersCount > 0 ? `${pendingOrdersCount}` : undefined },
    { name: 'Kelola Reservasi', href: '/dashboard/reservations', icon: 'event_seat', badge: `${reservations.length}` },
    { name: 'Stok Menu Digital', href: '/dashboard/menu', icon: 'restaurant_menu' },
    { name: 'Meja & QR Code', href: '/dashboard/tables', icon: 'qr_code_2' },
    { name: 'Laporan Penjualan', href: '/dashboard/reports', icon: 'monitoring' },
  ];

  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col md:flex-row text-on-surface">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-inverse-surface text-surface flex flex-col justify-between transition-transform duration-300 md:translate-x-0 md:static ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        
        <div>
          {/* Brand Header */}
          <div className="p-5 border-b border-surface/10 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-surface flex items-center justify-center p-1 shadow-xs">
                <img src="/logo.png" alt="Logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <span className="font-serif font-bold text-base text-primary-fixed block leading-none">
                  Lombok Idjo
                </span>
                <span className="text-[10px] text-tertiary-fixed font-bold tracking-wider uppercase">
                  POS & Management
                </span>
              </div>
            </Link>

            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-surface/70 hover:text-white p-1"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          {/* Nav Items */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-surface/80 hover:bg-surface/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[18px]">
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                  </div>

                  {item.badge && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive ? 'bg-white text-primary' : 'bg-primary text-on-primary'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-surface/10 space-y-3">
          <div className="bg-surface/10 p-2.5 rounded-xl text-[11px] space-y-0.5">
            <div className="text-surface/60">Waktu Operasional:</div>
            <div className="font-mono font-bold text-primary-fixed">{timeStr || '14:00:00 WIB'}</div>
            <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Sistem POS Online & Sync</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <Link href="/" className="text-primary-fixed hover:underline flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              <span>Buka Website</span>
            </Link>

            <button
              onClick={() => {
                if (confirm('Reset ulang data demo pesanan dan reservasi?')) {
                  resetAllData();
                  alert('Data demo telah di-reset!');
                }
              }}
              title="Reset Data Demo"
              className="text-red-300 hover:text-red-100 p-1"
            >
              <span className="material-symbols-outlined text-[18px]">restart_alt</span>
            </button>
          </div>
        </div>

      </aside>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
        />
      )}

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 bg-surface border-b border-outline-variant/30 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 rounded-lg hover:bg-surface-container text-on-surface"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
            
            <div>
              <h2 className="font-serif font-bold text-base text-on-surface">
                Dashboard Restoran
              </h2>
              <span className="text-[11px] text-on-surface-variant hidden sm:inline">
                Outlet Jl. Kalimantan No. 36, Madiun
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/order/meja-03"
              target="_blank"
              className="bg-surface-container hover:bg-surface-container-high text-primary font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 border border-outline-variant/40 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px] text-tertiary">qr_code_scanner</span>
              <span className="hidden sm:inline">Tes QR Meja 03</span>
            </Link>

            <Link
              href="/reservasi"
              target="_blank"
              className="bg-primary hover:bg-primary-container text-on-primary font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 shadow-xs transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">calendar_month</span>
              <span className="hidden sm:inline">Form Reservasi</span>
            </Link>
          </div>

        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>

      </div>

    </div>
  );
}
