import { AppSidebar } from "@/components/layout/app-sidebar";
import Navbar from "@/components/layout/navbar";
import { SidebarProvider } from "@/components/ui/sidebar";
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

  if (!cookie) {
    redirect("/");
  }

  return (
    <html lang="en">
      <body className="bg-gray-100">
        <SidebarProvider>
          <AppSidebar />
          <main className="flex h-screen flex-col overflow-hidden bg-gray-100">
            <Navbar />
            {children}
          </main>
        </SidebarProvider>
      </body>
    </html>
  );
}
