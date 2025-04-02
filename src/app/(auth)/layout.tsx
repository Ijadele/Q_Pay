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

  // if (cookie) {
  //   redirect("/dashboard");
  // }

  return (
    <html lang="en">
      <body className="relative mx-auto max-w-7xl">
        <div className="fixed top-0 left-0 w-full bg-white px-4 py-4 md:px-8 lg:px-16">
          <Logo />
        </div>
        <main className="px-4 pt-8">{children}</main>
      </body>
    </html>
  );
}
