# Lombok Idjo Madiun - Modern Web App (Next.js)

Website resmi dan sistem pemesanan modern **Rumah Makan Lombok Idjo Madiun** berbasis **Next.js (App Router, TypeScript, Tailwind CSS)**.

## 🚀 Fitur Utama

1. **Digital Menu**: Katalog 18+ masakan khas dengan rincian porsi, level pedas, dan status ketersediaan live.
2. **QR Ordering Per Meja**: Sesi pemesanan terkunci per meja fisik (`/order/[table]`), catatan khusus bumbu, floating cart, kalkulasi PB1 (10%), dan Live 4-Step Status Tracker.
3. **Reservasi Kalender**: Pemilihan tanggal bulanan, slot waktu (11:00 - 20:30), kapasitas tamu (Indoor AC, VIP, Gazebo), dan booking pass instan via WhatsApp.
4. **Kasir POS & Kitchen Display**: Live feed pesanan masuk, alur status masakan, saklar stok menu, dan cetak struk kasir.
5. **Table Management & QR Generator**: Layout meja, status okupansi, dan generator standing tent card QR meja fisik siap cetak.
6. **Proposal Eksekutif**: Halaman proposal siap cetak / simpan PDF (`/proposal`) untuk presentasi ke manajemen.

## 🛠️ Menjalankan Project

```bash
# Install dependencies
npm install

# Jalankan server development
npm run dev

# Build produksi
npm run build
npm run start
```

## 🌐 Struktur Routing

- `/` - Beranda Utama
- `/menu` - Daftar Menu Digital
- `/order` - Panduan & Simulator Scan QR Meja
- `/order/[table]` - Sesi Pemesanan Meja Terkunci (cth: `/order/meja-03`)
- `/reservasi` - Reservasi Meja Kalender
- `/dashboard` - Overview Metrik & Omzet
- `/dashboard/orders` - Kasir POS & Live Kitchen Feed
- `/dashboard/reservations` - Manajemen Reservasi Tamu
- `/dashboard/menu` - Saklar Stok Menu Digital
- `/dashboard/tables` - Table Management & Standing Tent Card QR Generator
- `/dashboard/reports` - Laporan Penjualan & Top Menu
- `/proposal` - Dokumen Proposal Eksekutif Siap PDF
- `/tentang`, `/event`, `/lokasi` - Halaman Informasi Pendukung
