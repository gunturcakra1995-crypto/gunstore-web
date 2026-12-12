import Link from "next/link";
import { formatRupiah } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
export function ProductCard({ p }: { p: any }) {
  return <Link href={"/produk/" + p.slug}><Card className="group transition hover:border-champagne/50"><div className="flex justify-between"><Badge>{p.badge}</Badge><span className="text-xs text-white/50">Stok: {p.stock}</span></div><h3 className="mt-3 font-display text-lg font-bold">{p.name}</h3><p className="text-sm text-white/60">{p.variant}</p><div className="mt-3 flex items-baseline gap-2"><span className="text-sm text-white/40 line-through">{formatRupiah(p.compare)}</span><span className="text-lg font-bold text-champagne">{formatRupiah(p.sell)}</span></div><div className="mt-3 rounded-full bg-champagne py-2 text-center text-sm font-bold text-black">Beli di Web</div></Card></Link>;
}
