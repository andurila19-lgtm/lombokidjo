'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Beranda', href: '/' },
    { name: 'Daftar Menu', href: '/menu' },
    { name: 'Reservasi Meja', href: '/reservasi' },
    { name: 'Tentang Kami', href: '/tentang' },
    { name: 'Event & Paket', href: '/event' },
    { name: 'Lokasi', href: '/lokasi' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-primary text-on-primary text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 border-b border-primary-container">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
          <span>Buka Setiap Hari: 10:00 - 22:00 WIB</span>
        </span>
        <span className="hidden sm:inline opacity-60">|</span>
        <span className="hidden sm:inline">Jl. Kalimantan No. 36, Madiun</span>
        <span className="hidden md:inline opacity-60">|</span>
        <a href="tel:081234567890" className="hidden md:inline hover:underline text-on-primary-container font-semibold">
          Hubungi: 0812-3456-7890
        </a>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 w-full z-40 bg-background/95 backdrop-blur-md border-b border-outline-variant/30 transition-all duration-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-primary rounded-lg p-1">
            <div className="relative h-11 sm:h-12 w-11 sm:w-12 rounded-full overflow-hidden shadow-xs bg-surface-container flex items-center justify-center">
              <img src="/logo.png" alt="Lombok Idjo Logo" className="h-full w-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold text-primary tracking-tight leading-none">
                Lombok Idjo
              </span>
              <span className="text-xs text-tertiary font-medium tracking-widest uppercase">
                Madiun
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors ${
                    isActive
                      ? 'text-primary font-bold relative after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-primary'
                      : 'text-on-surface-variant hover:text-primary font-medium'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/dashboard"
              title="Admin & Kasir Portal"
              className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <span className="material-symbols-outlined text-[20px]">manage_accounts</span>
            </Link>

            <Link
              href="/reservasi"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md hover:bg-primary-container hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 hover:-translate-y-0.5"
            >
              <span className="material-symbols-outlined text-[18px]">calendar_month</span>
              <span>Reservasi Meja</span>
            </Link>
          </div>

          {/* Mobile Actions & Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/reservasi"
              className="bg-primary text-on-primary px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs sm:hidden"
            >
              <span className="material-symbols-outlined text-[16px]">calendar_month</span>
              <span>Reservasi</span>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Buka Menu Navigasi"
              className="p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>

        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-outline-variant/30 bg-surface px-4 pt-3 pb-6 space-y-2 shadow-lg animate-fadeIn">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-base ${
                  pathname === link.href
                    ? 'bg-surface-container text-primary font-bold'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-primary font-medium'
                }`}
              >
                <span>{link.name}</span>
              </Link>
            ))}

            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-primary hover:bg-surface-container font-bold text-base border-t border-outline-variant/30 pt-3"
            >
              <span className="material-symbols-outlined text-[20px]">shield_person</span>
              <span>Admin & Kasir Portal</span>
            </Link>

            <div className="pt-2">
              <Link
                href="/reservasi"
                onClick={() => setMobileOpen(false)}
                className="w-full bg-primary text-on-primary py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2 shadow-md"
              >
                <span className="material-symbols-outlined">calendar_month</span>
                <span>Reservasi Meja Sekarang</span>
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
