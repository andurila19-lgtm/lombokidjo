import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function TentangPage() {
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
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA6sAGzB-FqUMyb_I0IjEt4utfOoI2_tQbu8ZxSIikkJx4kwmMu1qUrfB0lnOkBRqMrVXsPn50gynmJNSTVhXomK3Q0wRMs-WXUrYBvsR-DV25VS-kGuqs8doqcExjqZ9AmCUix1ZxJ4IS1IEWrsG_N4j47L7sKOEygmoU2L29so4QbZA59GXVFv1kWirJHD1RYDBsOt3mvgtcxwTD1F70IsNZu-U3UeLDrYfODnwpcHhEI0dEBQ7GdKA')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-inverse-surface/60 to-transparent" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-surface">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary-fixed mb-2 block">
              [ Kisah & Filosofi ]
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold mb-3">Tentang Lombok Idjo</h1>
            <p className="text-xs sm:text-base text-surface/90 max-w-2xl mx-auto leading-relaxed">
              Kisah perjalanan kuliner autentik Nusantara dari cobek tanah liat sederhana hingga menjadi rumah makan keluarga terpercaya di Kota Madiun.
            </p>
          </div>
        </section>

        {/* STORY */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary font-serif italic block">
                [ Sejak 2008 ]
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-on-surface">
                Warisan Rasa yang Mengikat Keluarga
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Berawal dari kecintaan terhadap racikan rempah tradisional Jawa, Lombok Idjo Madiun hadir membawa komitmen menghidangkan masakan yang tidak hanya lezat, namun juga menghadirkan kehangatan layaknya masakan ibu di rumah.
              </p>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Keunikan sambal ijo kami terletak pada proses uleg dadakan yang memadukan cabai hijau segar perkebunan lokal dengan terasi sangrai pilihan dan perasan jeruk limau segar.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-lg border border-outline-variant/30 bg-surface-dim">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfQCksFxi_YCCnGIWy5hdpSzkhrQK6erjIGfz0aFfVUAhA-3gNwyw1S9H1JJsIvhv_KxN4ghbw1_1N3TetXZYm6icjrLVVYcPgsj7XjxAsMFL-XkcfJRYiMdDbZaoGimFi28puYXXBDDJ3Qq2jRH9jwWi1o40gEqPpB4WVCRkSFKePSGmiAcncKzKZbOaepv0OYvcgP7fw5Lfo-nu65Vf3oA5Dxm_QpkGrSjmcHEV1PBc3erb6-BdiaQ"
                alt="Sajian Tradisional"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-surface-container-low py-12 border-y border-outline-variant/30 text-center px-4">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-2">
            Mari Bersantap Bersama Kami
          </h3>
          <p className="text-xs text-on-surface-variant max-w-md mx-auto mb-6">
            Rasakan kelezatan sambal ijo legendaris bersama kerabat dan keluarga tercinta di Jl. Kalimantan No. 36, Madiun.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              href="/reservasi"
              className="bg-primary hover:bg-primary-container text-on-primary font-bold px-6 py-2.5 rounded-xl text-xs shadow-md"
            >
              Reservasi Meja
            </Link>
            <Link
              href="/menu"
              className="bg-surface hover:bg-surface-container text-on-surface border border-outline-variant/40 font-semibold px-6 py-2.5 rounded-xl text-xs"
            >
              Lihat Menu
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
