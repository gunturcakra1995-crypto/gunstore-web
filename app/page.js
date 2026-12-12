const products = [
  { name: " 【entity-CapCut¦canonical_name=CapCut】 Private", variant: "7 Hari - Private", price: "Rp11.500", old: "Rp21.500", tag: "BEST SELLER", stock: 42 },
  { name: " 【entity-CapCut¦canonical_name=CapCut】 Private", variant: "30 Hari - Private", price: "Rp20.000", old: "Rp30.000", tag: "PALING HEMAT", stock: 38 },
  { name: " 【entity-Netflix¦canonical_name=Netflix】 Premium", variant: "1 Bulan - Private", price: "Rp35.000", old: "Rp54.000", tag: "PRIVATE", stock: 25 },
  { name: " 【entity-Spotify¦canonical_name=Spotify】 Premium", variant: "1 Bulan - Private", price: "Rp25.000", old: "Rp39.900", tag: "PRIVATE", stock: 31 },
  { name: " 【entity-Canva¦canonical_name=Canva】 Pro", variant: "1 Bulan - Private", price: "Rp15.000", old: "Rp25.000", tag: "PRIVATE", stock: 50 },
  { name: "YouTube Premium", variant: "1 Bulan - Private", price: "Rp22.000", old: "Rp35.000", tag: "PRIVATE", stock: 20 },
];
export default function Home(){
  return (
    <main>
      <section className="hero"><div className="wrap center">
        <div className="pill">✦ GunStore • Aplikasi Premium • Langsung Dikirim</div>
        <h1>Premium<br/><span className="gold">Tanpa Mahal.</span></h1>
        <p className="sub">Rumahnya anak edit & anak nonton hemat. 【entity-CapCut¦canonical_name=CapCut】 Private, 【entity-Netflix¦canonical_name=Netflix】, 【entity-Spotify¦canonical_name=Spotify】, 【entity-Canva¦canonical_name=Canva】, YouTube Premium. Harga jujur, akun private, garansi.</p>
        <div className="cta"><a href="#katalog" className="btn-gold">Lihat Katalog ↓</a><a href="https://wa.me/6281547443547?text=Halo%20GunStore" target="_blank" className="btn-glass">Order via WA • ketik .menu</a></div>
      </div></section>
      <section id="katalog" className="wrap"><h2>Katalog Paling Laris</h2><p className="muted">Harga final, tanpa biaya tersembunyi. Stok update.</p>
        <div className="grid">{products.map((p,i)=>(
          <div key={i} className="card"><div className="row"><span className="tag">{p.tag}</span><span className="stock">Stok: {p.stock}</span></div><div className="pname">{p.name}</div><div className="muted small">{p.variant}</div><div className="price"><span className="old">{p.old}</span> <b className="gold">{p.price}</b></div><a href={`https://wa.me/6281547443547?text=Halo%20GunStore,%20mau%20order%20${p.name}%20${p.variant}`} target="_blank" className="btn-buy">Beli Sekarang</a></div>
        ))}</div>
      </section>
      <section className="wrap"><div className="banner"><div><h3>Garansi & Klaim Gampang</h3><p className="muted">Kalau akun bermasalah, chat CS, sertakan invoice. Kita ganti / refund sesuai ketentuan.</p></div><a href="https://wa.me/6285842512212?text=Halo%20CS%20GunStore" target="_blank" className="btn-gold">Chat CS Garansi</a></div></section>
    </main>
  );
}
