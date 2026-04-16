import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const logoSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-logo-serif",
});

export const metadata: Metadata = {
  title: "Lumière Studio",
  description: "Photography & visual storytelling",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${logoSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#080808] font-sans text-[#f5f0e8]">
        <Navbar logoClassName={logoSerif.className} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
