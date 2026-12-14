export default function Page() {
  return (
    <main style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'#0a0a0f',color:'#fff',padding:24,fontFamily:'system-ui,sans-serif'}}>
      <div style={{maxWidth:520,width:'100%',textAlign:'center',background:'#15151f',border:'1px solid #2a2a3a',borderRadius:24,padding:'40px 28px'}}>
        <div style={{display:'inline-block',background:'#f5c518',color:'#000',fontWeight:700,fontSize:12,letterSpacing:2,padding:'6px 14px',borderRadius:999,marginBottom:20}}>MAINTENANCE</div>
        <h1 style={{fontSize:32,lineHeight:1.2,marginBottom:12}}>GunStore Lagi Diperbaiki</h1>
        <p style={{color:'#b8b8c7',lineHeight:1.6,fontSize:15}}>Kami lagi benerin web biar lebih cepat, lebih aman, dan lebih nyaman buat order.</p>
        <p style={{color:'#b8b8c7',lineHeight:1.6,fontSize:15,marginTop:8}}>Mohon tunggu sebentar, web akan balik lagi setelah perbaikan selesai.</p>
        <a href="https://wa.me/6285842512212" style={{display:'inline-block',marginTop:22,background:'#25D366',color:'#fff',textDecoration:'none',fontWeight:700,padding:'13px 22px',borderRadius:999}}>Hubungi WhatsApp</a>
        <div style={{marginTop:18,fontSize:12,color:'#77778a'}}>GunStore - Premium Tanpa Mahal</div>
      </div>
    </main>
  )
}
