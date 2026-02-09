import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, Rajdhani } from "next/font/google";

import "./globals.css";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
});

export const metadata: Metadata = {
  title: "VALOSTAT // Personal Tracker",
  description: "Your personalized Valorant performance dashboard",
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${_inter.variable} ${_rajdhani.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
