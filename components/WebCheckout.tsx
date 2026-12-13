"use client";
import { useState } from "react";
export default function WebCheckout({ product, onClose }: any) {
  const [target, setTarget] = useState("");
  const [step, setStep] = useState<"form"|"qris"|"done">("form");
  const [qris, setQris] = useState<any>(null);
  const [refId, setRefId] = useState("");
  const [creds, setCreds] = useState<any>(null);
  if (!product) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.8)", zIndex:50, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ background:"#0a0a0a", border:"1px solid #c9a227", borderRadius:16, padding:20, width:"100%", maxWidth:400 }}>
        <div style={{ display:"flex", justifyContent:"space-between" }}><b>{product.name}</b><button onClick={onClose}>✕</button></div>
        <p style={{ color:"#c9a227" }}>Rp {product.sell?.toLocaleString("id-ID")} • Stok: {product.stock}</p>
        {step==="form" && (<>
          <label>Tujuan / Email / Username</label>
          <input value={target} onChange={(e)=>setTarget(e.target.value)} placeholder="contoh: email@gmail.com" style={{ width:"100%", padding:10, marginTop:6, borderRadius:8, background:"#111", color:"#fff", border:"1px solid #333" }} />
          <button disabled={!target} onClick={async()=>{ const r = await fetch("/api/web-order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug:product.slug,target,sell:product.sell})}); const j = await r.json(); if(j.ok){ setQris(j.qris); setRefId(j.refId); setStep("qris"); } else alert("Gagal bikin QRIS: "+(j.error||"")) }} style={{ width:"100%", marginTop:12, padding:12, background:"#c9a227", color:"#000", borderRadius:10, fontWeight:700 }}>Beli Sekarang • Bayar QRIS</button>
          <p style={{ fontSize:12, opacity:.7 }}>Pembayaran & pengiriman akun 100% di web ini, tanpa WA.</p>
        </>)}
        {step==="qris" && (<>
          <div style={{ background:"#fff", padding:12, borderRadius:12, textAlign:"center", color:"#000" }}>
            <p><b>Scan QRIS - Rp {product.sell?.toLocaleString("id-ID")}</b></p>
            <p style={{ fontSize:12 }}>Order: {product.slug?.slice(0,8)} • Tujuan: {target}</p>
            {qris?.qr_image_url ? <img src={qris.qr_image_url} alt="QRIS" style={{width:"100%",maxWidth:220,margin:"0 auto",display:"block"}}/> : <p>QRIS lagi dibikin...</p>}
            <p style={{ fontSize:12 }}>Abis bayar, klik Cek Pembayaran</p>
          </div>
          <button onClick={async()=>{ const r = await fetch("/api/web-order/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refId})}); const j = await r.json(); if(j.paid){ setCreds(j.credentials); setStep("done"); } else alert("Belum lunas, coba lagi 10 detik"); }} style={{ width:"100%", marginTop:12, padding:12, background:"#c9a227", color:"#000", borderRadius:10, fontWeight:700 }}>Saya Sudah Bayar • Cek Pembayaran</button>
        </>)}
        {step==="done" && (<>
          <p>✅ Lunas! Akun kamu:</p><pre style={{whiteSpace:"pre-wrap",background:"#111",padding:10,borderRadius:8}}>{JSON.stringify(creds,null,2)}</pre>
          <p style={{ fontSize:12, opacity:.7 }}>Untuk sekarang, QRIS real + kirim akun otomatisnya nyambung ke VPS, gue siapin di langkah berikutnya.</p>
        </>)}
      </div>
    </div>
  );
}
