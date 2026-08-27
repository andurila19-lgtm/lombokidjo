import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function LokasiPage() {
  return (
    <>
      <Navbar />

      <main className="w-full pb-20">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary font-serif italic block">
              [ Kunjungi Kami ]
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-on-surface">
              Lokasi & Jam Operasional
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Terletak strategis di pusat Kota Madiun dengan area parkir luas dan suasana yang nyaman untuk santap bersama.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Info */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-surface rounded-3xl p-6 border border-outline-variant/40 shadow-sm space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">location_on</span>
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-on-surface">Alamat Outlet</h3>
                    <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                      Jl. Kalimantan No. 36, Kartoharjo, Kec. Kartoharjo, Kota Madiun, Jawa Timur 63116
                    </p>
                    <span className="text-[11px] text-tertiary font-bold mt-1 block">
                      (Sebelah utara Alun-Alun Madiun, 5 menit dari Stasiun)
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-surface-container flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">schedule</span>
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-on-surface">Jam Buka</h3>
                    <div className="text-xs text-on-surface-variant space-y-0.5 mt-0.5">
                      <div>Senin - Jumat: <strong>10:00 - 22:00 WIB</strong></div>
                      <div>Sabtu - Minggu: <strong>10:00 - 22:30 WIB</strong></div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-surface-container flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">call</span>
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-on-surface">Kontak & Layanan</h3>
                    <div className="text-xs text-on-surface-variant space-y-0.5 mt-0.5">
                      <div>Telepon / WhatsApp: <strong>0812-3456-7890</strong></div>
                      <div>Email: <strong>halo@lombokidjomadiun.com</strong></div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href="/reservasi"
                    className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-3 rounded-xl text-xs text-center block shadow"
                  >
                    Reservasi Meja Sebelum Berkunjung
                  </Link>
                </div>
              </div>

            </div>

            {/* Right Column: Google Maps Embed Simulation */}
            <div className="lg:col-span-7 bg-surface rounded-3xl overflow-hidden border border-outline-variant/40 shadow-sm h-96 relative">
              <iframe
                title="Peta Lokasi Lombok Idjo Madiun"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.4921633534577!2d111.52026857476442!3d-7.629999992383011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e79bef687127eab%3A0xe54d241774e50eb9!2sLombok%20Ijo%20Madiun!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>

          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}
