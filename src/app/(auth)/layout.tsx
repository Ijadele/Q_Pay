import type { Metadata } from "next";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Qorepay qr payment login",
  description: "Qorepay qr payment solutions",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookie = (await cookies()).get("token");

  if (cookie) {
    window.location.href = "/dashboard";
  }

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
