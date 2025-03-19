import type { Metadata } from "next";
import { Albert_Sans, Rubik } from "next/font/google";
import "./globals.css";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-albert-sans",
});

const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: "Qorepay qr payment",
  description: "Qorepay qr payment solutions",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${albertSans.variable} ${rubik.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
