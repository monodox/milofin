import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/cookie-consent";

const manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MiloFin - Stock Market, IPO & Mutual Fund Platform",
  description: "Your comprehensive platform for stock market, IPO, and mutual fund investments",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={manrope.className}>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
