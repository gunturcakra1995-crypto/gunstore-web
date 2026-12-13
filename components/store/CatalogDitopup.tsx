
"use client";
import { useEffect, useState, useMemo } from "react";
import WebCheckout from "@/components/WebCheckout";
import { groupProducts } from "@/integrations/supplier/khilmi/mapper";
const BRAND_COLOR: Record<string,string> = { "Netflix":"#E50914","Spotify":"#1DB954","CapCut":"#000000","Canva":"#8B3DFF","YouTube":"#FF0000","Disney+":"#113CCF","ChatGPT":"#10A37F","Alight Motion":"#00C2A8","Apple Music":"#A3AAAE" };
function BrandTile({ name }: { name:string }){
  const bg = BRAND_COLOR[name] || "#C9A227";
  return <div style={{ width:64, height:64, borderRadius:14, background:`linear-gradient(135deg, ${bg}, #0a0a0a)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, fontWeight:800, color:"#F5E6B8", border:"1px solid rgba(201,162,39,.4)", boxShadow:"0 4px 16px rgba(0,0,0,.4)" }}>{name[0]||"?"}</div>;
}
function StockBadge({ stock }: { stock:number }){
  if(stock===0) return <span style={{ background:"#FF3B30", color:"#fff", padding:"3px 8px", borderRadius:20, fontSize:11, fontWeight:700 }}>Habis</span>;
  if(stock<10) return <span style={{ background:"#FFC107", color:"#000", padding:"3px 8px", borderRadius:20, fontSize:11, fontWeight:700 }}>Sisa {stock}</span>;
  return <span style={{ background:"#1DB954", color:"#fff", padding:"3px 8px", borderRadius:20, fontSize:11, fontWeight:700 }}>Stok {stock}</span>;
}
export function CatalogDitopup(){
  const [all,setAll]=useState<any[]>([]); const [brands,setBrands]=useState<any[]>([]); const [q,setQ]=useState(""); const [tab,setTab]=useState("Semua"); const [loading,setLoading]=useState(true); const [selected,setSelected]=useState<any>(null);
  useEffect(()=>{ Promise.all([fetch("/api/products").then(r=>r.json()), fetch("/api/brands").then(r=>r.json()).catch(()=>({brands:[]}))]).then(([j,b]:any)=>{ setAll(j.products||[]); setBrands(b.brands||[]); setLoading(false); }).catch(()=>setLoading(false)); fetch("/api/products").then(r=>r.json()).then(j=>{ setAll(j.products||[]); setLoading(false); }).catch(()=>setLoading(false)); },[]);
  const grouped = useMemo(()=>groupProducts(all, brands),[all]);
  const tabs = ["Semua", ...Array.from(new Set(grouped.map((p:any)=>p.cat)))];
  const filtered = grouped.filter((p:any)=>(tab==="Semua"||p.cat===tab) && p.displayName.toLowerCase().includes(q.toLowerCase()));
  return (
    <section id="katalog" style={{ background:"#0a0a0a", padding:"24px 0", color:"#fff" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 16px" }}>
        <div style={{ display:"flex", gap:8, alignItems:"center", background:"rgba(255,255,255,.05)", borderRadius:999, padding:"10px 14px", border:"1px solid rgba(255,255,255,.08)" }}><span style={{ color:"var(--gold)" }}>Q</span><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari di GunStore..." style={{ flex:1, background:"transparent", border:"none", outline:"none", color:"#fff" }} /></div>
        {/* Chip sticky di bawah header */}
        <div style={{ position:"sticky", top:64, zIndex:30, background:"#0a0a0a", padding:"12px 0 8px", display:"flex", gap:8, overflowX:"auto", maskImage:"linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)", WebkitMaskImage:"linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)" }}>
          {tabs.map((tb:any)=>(<button key={tb} onClick={()=>setTab(tb)} style={{ whiteSpace:"nowrap", padding:"7px 14px", borderRadius:999, border:"1px solid rgba(255,255,255,.12)", background:tab===tb?"var(--gold)":"rgba(255,255,255,.04)", color:tab===tb?"#000":"#fff", fontWeight:600, fontSize:13 }}>{tb}</button>))}
        </div>
        <p style={{ fontSize:13, opacity:.7, margin:"8px 0" }}>{loading?"Memuat...":`${filtered.length} produk • Stok diperbarui otomatis`}</p>
        {loading ? <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>{[0,1,2,3].map(i=>(<div key={i} style={{ height:220, borderRadius:20, background:"rgba(255,255,255,.05)", animation:"fadeUp .4s" }} />))}</div> : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>
          {filtered.map((p:any,i:number)=>(
            <div key={p.displayName} onClick={()=>setSelected(p)} className="animate-fadeUp" style={{ animationDelay:`${i*60}ms`, display:"flex", flexDirection:"column", gap:10, padding:14, borderRadius:20, border:"1px solid rgba(201,162,39,.35)", background:"linear-gradient(160deg, rgba(255,255,255,.06), rgba(0,0,0,.6))", boxShadow:"0 8px 30px rgba(0,0,0,.35)", cursor:p.totalStock===0?"not-allowed":"pointer", transition:"transform .2s, box-shadow .2s" } as any} onMouseEnter={e=>{ (e.currentTarget as any).style.transform="translateY(-3px)"; (e.currentTarget as any).style.boxShadow="0 12px 40px rgba(201,162,39,.25)"; }} onMouseLeave={e=>{ (e.currentTarget as any).style.transform="none"; (e.currentTarget as any).style.boxShadow="0 8px 30px rgba(0,0,0,.35)"; }}>
              <BrandTile name={p.displayName} />
              <div style={{ fontSize:16, fontWeight:600, lineHeight:1.25 }} className="line-clamp-2">{p.displayName}</div>
              <div style={{ fontSize:11, opacity:.7 }}>{p.variants.length} varian • {p.cat} {p.isHead && <span title={p.headInfo}>• Akun Utama</span>}</div>
              <div><StockBadge stock={p.totalStock} /></div>
              <div style={{ marginTop:"auto", display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:8 }}><div><div style={{ fontSize:11, opacity:.6 }}>Mulai</div><div style={{ color:"var(--gold)", fontWeight:800, fontSize:16 }}>Rp {p.minSell.toLocaleString("id-ID")}</div></div><div style={{ width:36, height:36, borderRadius:999, background:"var(--gold)", color:"#000", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, opacity:p.totalStock===0?0.4:1 }}>→</div></div>
            </div>
          ))}
        </div>)}
        <WebCheckout product={selected} onClose={()=>setSelected(null)} />
      </div>
    </section>
  );
}
