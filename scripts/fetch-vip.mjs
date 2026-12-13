import fs from "node:fs";
const key = process.env.KHILMI_API_KEY || "";
if (!key) { console.error("NO_KEY"); process.exit(1); }
const r = await fetch("https://vipsupply.my.id/api/v1/products", { headers: { Authorization: `Bearer ${key}` } });
const j = await r.json();
const list = j.data || [];
const mapped = list.map((p) => ({
  slug: String(p.id || p.sku || ""),
  name: p.name || "Produk",
  variant: p.name?.split(" ").slice(-2).join(" ") || "Private",
  cat: p.category || "Aplikasi Premium",
  sell: Number(p.cost_price || 0) + 8000,
  stock: Number(p.stock_count || 0),
})).filter((x) => x.slug);
fs.writeFileSync("public/products.json", JSON.stringify({ products: mapped, total: mapped.length, updated: new Date().toISOString() }));
console.log("wrote", mapped.length, "products");
