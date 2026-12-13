"use client";
import WebCheckout from "@/components/WebCheckout";
import { useState } from "react";
import Link from "next/link";
import { useEffect, useState } from "react";
export function CatalogDitopup() {
  const [all, setAll] = useState<any[]>([]);
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("Semua");
  const [selected, setSelected] = useState<any>(null);
  useEffect(() => { fetch("/api/products").then(r => r.json()).then(j => setAll(j.products || [])).catch(() => {}); }, []);
  const tabs = ["Semua", ...Array.from(new Set(all.map((p) => p.cat)))];
  const filtered = all.filter((p) => (tab === "Semua" || p.cat === tab) && (p.name || "").toLowerCase().includes(q.toLowerCase()));
  return (
    <section id="katalog" className="bg-obsidian-900 py-6 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3">
          <span className="text-champagne">Q</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari di GunStore..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40" />
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={t === tab ? "shrink-0 rounded-full bg-champagne px-4 py-2.5 text-sm font-bold text-black" : "shrink-0 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/70"}>
              {t}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-white/50">{filtered.length} produk di {tab} - Harga final, stok dari VIP</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.slug} onClick={() => setSelected(p)} className="block rounded-[20px] border border-[#d4af6a]/20 bg-white/[0.03] p-3" style={{cursor:"pointer"}}>
              <div className="flex aspect-square items-center justify-center rounded-[16px] bg-[radial-gradient(circle_at_50%_30%,rgba(212,175,106,0.35),#111)]">
                <span className="text-3xl font-black text-champagne">{(p.name || "?")[0]}</span>
              </div>
              <p className="mt-3 text-[11px] text-champagne/80">{p.cat}</p>
              <h3 className="text-[15px] font-bold leading-tight">{p.name}</h3>
              <p className="text-xs text-white/50">{p.variant} - Stok: {p.stock}</p>
              <div className="mt-3 flex items-end justify-between">
                <div><p className="text-[11px] text-white/40">Mulai</p><p className="text-[15px] font-bold text-champagne">Rp{p.sell?.toLocaleString("id-ID")}</p></div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-champagne text-sm font-bold text-black">→</span>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p className="mt-6 text-center text-sm text-white/50">Belum ada produk. Cek key VIP di Vercel / .env dulu.</p>}
      </div>
    <WebCheckout product={selected} onClose={() => setSelected(null)} />
      </section>
  );
}
export default CatalogDitopup;