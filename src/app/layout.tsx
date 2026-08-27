import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import DemoSwitcher from "@/components/DemoSwitcher";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "Lombok Idjo Madiun - Tempatnja Makan Semoea Kalangan",
  description: "Website Resmi Rumah Makan Lombok Idjo Madiun. Nikmati sajian ayam goreng sambal ijo legendaris, reservasi meja interaktif, dan pesan langsung dari meja via QR Code.",
  keywords: ["Lombok Idjo", "Kuliner Madiun", "Ayam Goreng Lombok Idjo", "Sambal Ijo", "Reservasi Restoran Madiun", "QR Ordering Restoran"],
  authors: [{ name: "Lombok Idjo Madiun" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-on-background antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
        <StoreProvider>
          {children}
          <DemoSwitcher />
        </StoreProvider>
      </body>
    </html>
  );
}
