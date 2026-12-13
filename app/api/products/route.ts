import { NextResponse } from "next/server";
export async function GET() {
  const key = process.env.KHILMI_API_KEY || process.env.VIP_API_KEY || "";
  if (!key) return NextResponse.json({ products: [], debug: "NO_KEY_IN_VERCEL" });
  try {
    const r = await fetch("https://vipsupply.my.id/api/v1/products", { headers: { Authorization: `Bearer ${key}` }, cache: "no-store" });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return NextResponse.json({ products: [], debug: "VIP_STATUS_" + r.status, vip_msg: j.message || j.error || "unauthorized" });
    const list = j.data || j.products || [];
    const arr = Array.isArray(list) ? list : [];
    const mapped = arr.map((p: any) => ({
      slug: String(p.slug || p.id || p.product_id || ""),
      name: p.name || p.product_name || "Produk",
      variant: p.variant || p.duration || "Private",
      cat: p.category || p.category_name || p.type || "Aplikasi Premium",
      sell: (Number(p.cost_price ?? p.price ?? 0)) + 8000,
      stock: Number(p.stock_count ?? p.stock ?? 0),
    })).filter((x: any) => x.slug);
    return NextResponse.json({ products: mapped, total_vip: arr.length });
  } catch (e: any) {
    return NextResponse.json({ products: [], debug: "FETCH_ERROR_" + e.message });
  }
}
