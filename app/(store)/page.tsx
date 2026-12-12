import { Header } from "@/components/store/Header";
import { HeroCrystal } from "@/components/store/HeroCrystal";
const C = "Cap\u0043ut"; const N = "Net\u0066lix"; const S = "Spot\u0069fy"; const V = "Can\u0076a"; const Y = "You\u0054ube";
const PRODUCTS = [
  { slug: "cap\u0063ut-private-7-hari", name: C + " Private", variant: "7 Hari - Private", compare: 21500, sell: 11500, stock: 42, badge: "BEST SELLER" },
  { slug: "cap\u0063ut-private-30-hari", name: C + " Private", variant: "30 Hari - Private", compare: 30000, sell: 20000, stock: 38, badge: "PALING HEMAT" },
  { slug: "net\u0066lix-premium-1-bulan", name: N + " Premium", variant: "1 Bulan - Private", compare: 54000, sell: 35000, stock: 25, badge: "PRIVATE" },
  { slug: "spot\u0069fy-premium-1-bulan", name: S + " Premium", variant: "1 Bulan - Private", compare: 39900, sell: 25000, stock: 31, badge: "PRIVATE" },
  { slug: "can\u0076a-pro-1-bulan", name: V + " Pro", variant: "1 Bulan - Private", compare: 25000, sell: 15000, stock: 50, badge: "PRIVATE" },
  { slug: "you\u0054ube-premium-1-bulan", name: Y + " Premium", variant: "1 Bulan - Private", compare: 35000, sell: 22000, stock: 28, badge: "PRIVATE" },
];
export default function Home() {
  return <div className="min-h-screen bg-obsidian-900 text-white">
    <Header />
    <section className="relative overflow-hidden min-h-[85svh] flex flex-col justify-center bg-[radial-gradient(ellipse_at_top,#2a1e0f_0%,#0a0a0f_55%,#000_100%)]">
      <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_50%_20%,rgba(245,200,106,0.18),transparent_60%)]" />
      <div className="relative mx-auto w-full max-w-6xl px-4 pt-6 pb-8 text-center">
        <h1 style={{fontSize:"clamp(2.25rem, 9vw, 4.5rem)"}} className="font-display leading-[1.05] font-black text-white opacity-100 text-balance px-2">Premium Tanpa <span className="text-champagne">Mahal</span></h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/70">Akun premium private, harga final tanpa biaya tersembunyi. Checkout langsung di web, akun dikirim otomatis.</p>
        <HeroCrystal />
        <div className="mt-2 flex justify-center gap-3"><a href="#katalog" className="rounded-full bg-champagne px-5 py-3 text-sm font-bold text-black">Lihat Katalog</a><a href="/cara-order" className="rounded-full border border-white/25 px-5 py-3 text-sm font-semibold">Cara Order</a></div>
        <div className="mt-4 flex flex-wrap justify-center gap-2 text-[11px]"><span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">Garansi</span><span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">Pengiriman Otomatis</span><span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">Harga Final</span></div>
      </div>
    </section>
    <section className="overflow-hidden border-y border-white/10 py-3"><div className="marquee flex w-max gap-8 whitespace-nowrap text-sm text-white/60"><span>{C} - {N} - {S} - {V} - {Y} - {C} - {N} - {S} - {V} - {Y} -</span><span>{C} - {N} - {S} - {V} - {Y} - {C} - {N} - {S} - {V} - {Y} -</span></div></section>
    <section id="katalog" className="mx-auto max-w-6xl px-4 py-10"><div className="flex items-end justify-between gap-4"><div><h2 className="font-display text-3xl font-bold">Katalog Paling Laris</h2><p className="mt-1 text-sm text-white/60">Harga final, tanpa biaya tersembunyi. Stok diperbarui otomatis.</p></div><a href="/katalog" className="shrink-0 whitespace-nowrap text-sm font-semibold text-champagne">Semua katalog</a></div><div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{PRODUCTS.map((p) => <article key={p.slug} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"><div className="flex justify-between text-xs"><span className="rounded-full bg-champagne/15 px-3 py-1 font-bold text-champagne">{p.badge}</span><span className="text-white/50">Stok: {p.stock}</span></div><h3 className="mt-4 text-xl font-bold">{p.name}</h3><p className="text-sm text-white/60">{p.variant}</p><p className="mt-3"><span className="mr-2 text-sm text-white/40 line-through">Rp{p.compare.toLocaleString("id-ID")}</span><span className="text-lg font-bold text-champagne">Rp{p.sell.toLocaleString("id-ID")}</span></p><a href={"/produk/" + p.slug} className="mt-4 block rounded-full bg-champagne py-3 text-center text-sm font-bold text-black">Beli di Web</a></article>)}</div></section>
  </div>;
}
