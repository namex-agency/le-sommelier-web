import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Le Sommelier | Cave premium à Yaoundé",
  description:
    "Le Sommelier est une maison premium à Yaoundé dédiée aux champagnes, whiskys, vins, cadeaux et commandes en ligne.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#fbfaf7] text-[#111111]">
        <Header />

        <main>{children}</main>

        <Footer />

        <style>{`
          ::-webkit-scrollbar {
            width: 10px;
          }

          ::-webkit-scrollbar-track {
            background: #f4eee8;
          }

          ::-webkit-scrollbar-thumb {
            background: #8b0018;
            border-radius: 999px;
            border: 2px solid #f4eee8;
          }

          ::-webkit-scrollbar-thumb:hover {
            background: #b00020;
          }

          * {
            scrollbar-width: thin;
            scrollbar-color: #8b0018 #f4eee8;
          }
        `}</style>
      </body>
    </html>
  );
}