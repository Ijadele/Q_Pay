import Logo from "@/components/global/logo";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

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
    redirect("/dashboard");
  }

  return (
    <html lang="en">
      <body className="relative mx-auto max-w-7xl">
        <div className="container-padding fixed top-0 left-0 flex h-16 w-full items-center bg-white">
          <Logo />
        </div>
        <main className="container-padding h-screen overflow-y-hidden pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
