import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low pt-16 pb-12 border-t border-outline-variant/30 text-on-surface-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Lombok Idjo Logo" className="h-10 w-10 object-contain rounded-full shadow-xs" />
              <div>
                <span className="font-serif text-xl font-bold text-primary block leading-none">Lombok Idjo</span>
                <span className="text-[11px] text-tertiary font-bold tracking-widest uppercase">Madiun</span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-on-surface-variant/90">
              Menghadirkan kelezatan autentik masakan Jawa dengan sambal ijo khas uleg segar dan ayam goreng gurih sejak tahun 2008.
            </p>
          </div>

          {/* Col 2: Navigasi Cepat */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-on-surface uppercase tracking-wider">Navigasi</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/" className="hover:text-primary transition-colors">Beranda</Link></li>
              <li><Link href="/menu" className="hover:text-primary transition-colors">Daftar Menu & Sajian</Link></li>
              <li><Link href="/order/meja-01" className="hover:text-primary font-semibold text-tertiary transition-colors">Pesan di Meja (QR Order)</Link></li>
              <li><Link href="/reservasi" className="hover:text-primary transition-colors">Reservasi Meja Kalender</Link></li>
              <li><Link href="/event" className="hover:text-primary transition-colors">Event & Paket Rombongan</Link></li>
            </ul>
          </div>

          {/* Col 3: Jam Operasional & Layanan */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-on-surface uppercase tracking-wider">Jam Buka</h4>
            <ul className="space-y-1.5 text-xs">
              <li className="flex justify-between"><span className="text-on-surface-variant/80">Senin - Jumat:</span><span className="font-semibold text-on-surface">10:00 - 22:00</span></li>
              <li className="flex justify-between"><span className="text-on-surface-variant/80">Sabtu - Minggu:</span><span className="font-semibold text-on-surface">10:00 - 22:30</span></li>
              <li className="pt-2 text-[11px] text-primary font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-secondary inline-block animate-pulse"></span>
                <span>Dine-In • Take Away • QR Order</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Kontak & Lokasi */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-on-surface uppercase tracking-wider">Kontak & Alamat</h4>
            <p className="text-xs leading-relaxed">
              Jl. Kalimantan No. 36, Kartoharjo, Kec. Kartoharjo, Kota Madiun, Jawa Timur 63116
            </p>
            <div className="space-y-1 text-xs">
              <p><span className="font-semibold">Telepon / WA:</span> 0812-3456-7890</p>
              <p><span className="font-semibold">Instagram:</span> @lombokidjo.madiun</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-outline-variant/30 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Lombok Idjo Madiun. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-tertiary hover:underline font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">lock</span>
              <span>Admin & Kasir Portal</span>
            </Link>
            <span>•</span>
            <span className="text-on-surface-variant/80">Next.js Dynamic Engine</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
