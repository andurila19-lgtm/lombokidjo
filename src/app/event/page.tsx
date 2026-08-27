import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function EventPage() {
  return (
    <>
      <Navbar />

      <main className="w-full pb-20">
        {/* HERO */}
        <section className="relative w-full h-[50vh] min-h-[380px] flex items-center justify-center bg-inverse-surface overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center w-full h-full opacity-60"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBl88szOkPZFXTIoGzn5OiV1DbtJb_l1g5TpJ_mVPNgsX8hFMqR4Ou6QpDP0Ro_9w399d9enK8EVXG7bWbXa6Pbjpu7Ss7QSMkW8FLBpe63avN0CfkCNs9a7po1Hzz0rGlpQ2AieY8kxYONHJQ5amwVei4PLBmMSwSNMAK-4j9_4lmVu_zbpGzKa1StmG_DR63_a-DNnyT8VUO-IUuhNFsSLvwPcLijLCOLB1Kp9YmR7L8npX256OcHUQ')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-inverse-surface/60 to-transparent" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-surface">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary-fixed mb-2 block">
              [ Ruang & Acara Khusus ]
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold mb-3">Event & Paket Rombongan</h1>
            <p className="text-xs sm:text-base text-surface/90 max-w-2xl mx-auto leading-relaxed">
              Fasilitas ruang VIP private, paket prasmanan, dan nasi kotak higienis untuk menyempurnakan setiap momen berharga Anda di Madiun.
            </p>
          </div>
        </section>

        {/* PACKAGES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-on-surface">
              Pilihan Paket Acara & Rombongan
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant">
              Disesuaikan untuk berbagai skala acara mulai dari makan keluarga, rapat bisnis, arisan, hingga rombongan bus wisata.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Paket 1 */}
            <div className="bg-surface rounded-3xl p-6 border border-outline-variant/40 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <span className="bg-primary/10 text-primary text-[11px] font-bold px-3 py-1 rounded-full inline-block">
                  Paket Rapat / Bisnis
                </span>
                <h3 className="font-serif text-xl font-bold text-on-surface">Paket Ruang VIP Private</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Ruang eksklusif ber-AC dilengkapi proyektor, sound system, soundproof, dan layanan pelayan khusus.
                </p>
                <ul className="space-y-2 text-xs text-on-surface-variant pt-2 border-t border-surface-container">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check</span> Kapasitas 10 - 50 Orang</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check</span> Fasilitas Screen & WiFi Cepat</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check</span> Pilihan Set Menu / Prasmanan</li>
                </ul>
              </div>
              <div className="pt-6">
                <Link
                  href="/reservasi"
                  className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-3 rounded-xl text-xs text-center block shadow"
                >
                  Reservasi Ruang VIP
                </Link>
              </div>
            </div>

            {/* Paket 2 */}
            <div className="bg-surface rounded-3xl p-6 border-2 border-primary shadow-lg flex flex-col justify-between relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary text-[10px] font-bold px-3 py-1 rounded-full shadow">
                Paling Diminati
              </span>
              <div className="space-y-4">
                <span className="bg-tertiary/10 text-tertiary text-[11px] font-bold px-3 py-1 rounded-full inline-block">
                  Paket Wisata & Bus
                </span>
                <h3 className="font-serif text-xl font-bold text-on-surface">Paket Rombongan Bus</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Layanan makan cepat dan tertata untuk rombongan tour, ziarah, instansi, maupun study tour.
                </p>
                <ul className="space-y-2 text-xs text-on-surface-variant pt-2 border-t border-surface-container">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check</span> Parkir Bus Luas & Aman</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check</span> Makanan Siap Saji saat Tiba</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check</span> Free Makan Kru & Driver Bus</li>
                </ul>
              </div>
              <div className="pt-6">
                <Link
                  href="/reservasi"
                  className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-3 rounded-xl text-xs text-center block shadow"
                >
                  Pesan Paket Rombongan
                </Link>
              </div>
            </div>

            {/* Paket 3 */}
            <div className="bg-surface rounded-3xl p-6 border border-outline-variant/40 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <span className="bg-secondary/10 text-secondary text-[11px] font-bold px-3 py-1 rounded-full inline-block">
                  Catering & Event Luar
                </span>
                <h3 className="font-serif text-xl font-bold text-on-surface">Paket Nasi Kotak (Box)</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Kemasan box eksklusif higienis dengan lauk ayam goreng khas, sambal ijo, lalap, dan pelengkap.
                </p>
                <ul className="space-y-2 text-xs text-on-surface-variant pt-2 border-t border-surface-container">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check</span> Mulai dari Rp 35.000 / Box</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check</span> Pengantaran Tepat Waktu Madiun</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check</span> Sertifikasi Halal 100%</li>
                </ul>
              </div>
              <div className="pt-6">
                <a
                  href="https://wa.me/6281234567890?text=Halo%20Lombok%20Idjo%20Madiun,%20saya%20ingin%20tanya%20paket%20Nasi%20Kotak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 rounded-xl text-xs text-center block shadow"
                >
                  Tanya via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
