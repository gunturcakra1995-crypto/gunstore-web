import "./globals.css";
export const metadata = { title: "GunStore - Premium Tanpa Mahal", description: "GunStore - Aplikasi Premium, Harga Hemat, Langsung Dikirim." };
export default function RootLayout({ children }) {
  return (
    <html lang="id"><body>
      <header className="header"><div className="wrap"><a href="/" className="logo">✦ GunStore</a><a href="https://wa.me/6281547443547?text=Halo%20GunStore" target="_blank" className="btn-wa">Order via WA</a></div></header>
      {children}
      <footer className="footer"><div className="wrap"><div><b>✦ GunStore</b><br/>Premium Tanpa Mahal. gunstors.my.id</div><div>CS: 081547443547<br/>Order: DM 081547443547 ketik .menu</div></div></footer>
    </body></html>
  );
}
