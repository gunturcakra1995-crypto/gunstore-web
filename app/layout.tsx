import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "GunStore - Premium Tanpa Mahal", description: "Rumahnya anak edit & anak nonton hemat. Harga jujur, akun private, garansi." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="id" className="dark"><body className="bg-obsidian-900 text-white font-body antialiased">{children}</body></html>; }
