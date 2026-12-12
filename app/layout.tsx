import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "GunStore - Premium Tanpa Mahal", description: "Akun premium private, harga final." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id"><body className="bg-obsidian-900 text-white antialiased overflow-x-hidden">{children}</body></html>;
}
