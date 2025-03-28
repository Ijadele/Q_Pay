import type { Metadata } from "next";
import { Albert_Sans, Rubik, Poppins } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/providers/query-provider";
import { Toaster } from "sonner";
import ReduxProvider from "@/providers/redux-provider";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-albert-sans",
});

const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins", // Optional: Enables usage via CSS variables
});

export const metadata: Metadata = {
  title: "Qorepay qr payment",
  description: "Qorepay qr payment solutions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${albertSans.variable} ${poppins.variable} ${rubik.variable} antialiased`}
      >
        <ReduxProvider>
          <QueryProvider>
            <Toaster richColors position="top-right" />
            {children}
          </QueryProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
