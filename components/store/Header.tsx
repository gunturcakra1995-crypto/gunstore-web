import Link from "next/link";
export function Header() {
  const wa = process.env.NEXT_PUBLIC_WA_CS || "6285842512212";
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-obsidian-900/80 backdrop-blur"><div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3"><Link href="/" className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-champagne font-black text-black">G</span><span className="font-display text-lg font-bold">GunStore <span className="text-champagne text-xs">Premium Tanpa Mahal</span></span></Link><nav className="hidden md:flex gap-5 text-sm text-white/70"><Link href="/katalog">Katalog</Link><Link href="/promo">Promo</Link><Link href="/garansi">Garansi</Link><Link href="/ulasan">Ulasan</Link></nav><a href={"https://wa.me/" + wa} target="_blank" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">Chat CS</a></div></header>;
}
