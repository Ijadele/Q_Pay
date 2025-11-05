import DashboardLayout from "@/components/dashboard/dashboard-layout";
import type { Metadata } from "next";
// import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Qorepay qr",
  description: "Qorepay qr payment solutions",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Commented out auth redirect to allow viewing dashboard pages without login.
  // const cookie = (await cookies()).get("token");

  // if (!cookie) {
  //   redirect("/");
  // }

  return (
    <html lang="en">
      <body className="bg-gray-100">
        <DashboardLayout>{children}</DashboardLayout>
      </body>
    </html>
  );
}
