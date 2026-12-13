
"use client";
import { useState, useEffect } from "react";
import { getChannels } from "@/integrations/supplier/khilmi/mapper";
export default function WebCheckout({ product, onClose }: any){
  const [target,setTarget]=useState(""); const [email,setEmail]=useState(""); const [voucher,setVoucher]=useState(""); const [method,setMethod]=useState("qris"); const [variantIdx,setVariantIdx]=useState(0); const [step,setStep]=useState<"form"|"qris"|"done">("form"); const [qris,setQris]=useState<any>(null); const [refId,setRefId]=useState(""); const [creds,setCreds]=useState<any>(null);
  const variant = product?.variants?.[variantIdx] || product;
  const requiresTarget = variant?.requiresTarget ?? product?.requiresTarget ?? false;
  useEffect(()=>{ if(product){ document.body.style.overflow="hidden"; setStep("form"); setVariantIdx(0); setTarget(""); } else document.body.style.overflow=""; return ()=>{ document.body.style.overflow=""; }; },[product]);
  if(!product) return null;
  const total = variant?.sell || product?.minSell || 0;
  return (
    <div style={{ position:"fixed", inset:0, zIndex:60, background:"rgba(0,0,0,.6)", display:"flex", alignItems:"flex-end", justifyContent:"center" }} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{ width:"100%", maxWidth:480, maxHeight:"90dvh", overflow:"auto", background:"#0a0a0a", borderTop:"1px solid var(--gold)", borderRadius:"20px 20px 0 0", padding:20 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}><div style={{ display:"flex", gap:10, alignItems:"center" }}><div style={{ width:44, height:44, borderRadius:12, background:"linear-gradient(135deg, var(--gold), #0a0a0a)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800 }}>{product.displayName?.[0]}</div><div><b>{product.displayName}</b><div style={{ fontSize:12, opacity:.7 }}>{variant?.variant}</div></div></div><button onClick={onClose}>✕</button></div>
        <div style={{ marginTop:12 }}><label style={{ fontSize:12, opacity:.7 }}>Pilih Varian</label><select value={variantIdx} onChange={e=>setVariantIdx(Number(e.target.value))} style={{ width:"100%", padding:10, marginTop:4, borderRadius:10, background:"#111", color:"#fff", border:"1px solid #333" }}>{(product.variants||[product]).map((v:any,i:number)=>(<option key={i} value={i}>{v.variant} - Rp {v.sell.toLocaleString("id-ID")} • Stok {v.stock}</option>))}</select></div>
        {step==="form" && (<>
          <div style={{ marginTop:12 }}><label>Email * (untuk bukti & pengiriman)</label><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email@gmail.com" type="email" style={{ width:"100%", padding:10, marginTop:4, borderRadius:10, background:"#111", color:"#fff", border:"1px solid #333" }} /></div>
          {requiresTarget && <div style={{ marginTop:10 }}><label>Tujuan / Username *</label><input value={target} onChange={e=>setTarget(e.target.value)} placeholder="Username / ID game" style={{ width:"100%", padding:10, marginTop:4, borderRadius:10, background:"#111", color:"#fff", border:"1px solid #333" }} /></div>}
          <div style={{ marginTop:10 }}><label>Kode Voucher (opsional)</label><input value={voucher} onChange={e=>setVoucher(e.target.value)} placeholder="GUNSTORE10" style={{ width:"100%", padding:10, marginTop:4, borderRadius:10, background:"#111", color:"#fff", border:"1px solid #333" }} /></div>
          <div style={{ marginTop:12 }}><label>Metode Bayar</label>{getChannels().map((c:any)=>(<div key={c.id} onClick={()=>setMethod(c.id)} style={{ display:"flex", gap:10, padding:10, marginTop:6, borderRadius:10, border:method===c.id?"1px solid var(--gold)":"1px solid #333", background:method===c.id?"rgba(201,162,39,.1)":"#111", cursor:"pointer" }}><span>{c.icon}</span><div><b>{c.name}</b><div style={{ fontSize:12, opacity:.7 }}>{c.desc}</div></div></div>))}</div>
          <div style={{ marginTop:12, padding:12, background:"rgba(255,255,255,.05)", borderRadius:10, display:"flex", justifyContent:"space-between" }}><span>Total</span><b style={{ color:"var(--gold)" }}>Rp {total.toLocaleString("id-ID")}</b></div>
          <button disabled={!email || (requiresTarget && !target)} onClick={async()=>{ const r=await fetch("/api/web-order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug:variant.slug,target:requiresTarget?target:email,sell:total})}); const j=await r.json(); if(j.ok){ setQris(j.qris); setRefId(j.refId); setStep("qris"); } else alert("Gagal bikin QRIS: "+(j.error||"")); }} style={{ width:"100%", marginTop:12, padding:14, background:"var(--gold)", color:"#000", borderRadius:12, fontWeight:800, opacity:(!email||(requiresTarget&&!target))?0.5:1 }}>Beli Sekarang • Bayar QRIS</button>
          <p style={{ fontSize:12, opacity:.7, marginTop:8 }}>Akun dikirim otomatis ke halaman pesanan dan email setelah bayar.</p>
        </>)}
        {step==="qris" && (<><div style={{ background:"#fff", padding:12, borderRadius:12, textAlign:"center", color:"#000" }}>{qris?.qr_image_url ? <img src={qris.qr_image_url} alt="QRIS" style={{ width:"100%", maxWidth:220, margin:"0 auto", display:"block" }} /> : <p>QRIS lagi dibikin...</p>}<p style={{ fontSize:12 }}>Total Rp {total.toLocaleString("id-ID")} • {email}</p></div><button onClick={async()=>{ const r=await fetch("/api/web-order/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refId})}); const j=await r.json(); if(j.paid){ setCreds(j.credentials); setStep("done"); } else alert("Belum lunas, coba lagi 10 detik"); }} style={{ width:"100%", marginTop:12, padding:14, background:"var(--gold)", color:"#000", borderRadius:12, fontWeight:800 }}>Saya Sudah Bayar • Cek Pembayaran</button></>)}
        {step==="done" && (<><p>✅ Lunas! Akun kamu:</p><pre style={{ whiteSpace:"pre-wrap", background:"#111", padding:10, borderRadius:8, fontSize:12 }}>{JSON.stringify(creds,null,2)}</pre><p style={{ fontSize:12, opacity:.7 }}>Akun dikirim otomatis ke halaman pesanan dan email setelah bayar.</p></>)}
      </div>
    </div>
  );
}
