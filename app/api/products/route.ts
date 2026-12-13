import { NextResponse } from "next/server";
export async function GET() {
  const key = process.env.KHILMI_API_KEY || process.env.VIP_API_KEY || "";
  try {
    const r = await fetch("https://vipsupply.my.id/api/v1/products", { headers: { Authorization: `Bearer ${key}` }, cache: "no-store" });
    const j = await r.json();
    const list = j.data || j.products || j || [];
    const arr = Array.isArray(list) ? list : [];
    const mapped = arr.map((p: any) => ({
      slug: String(p.slug || p.id || p.product_id || ""),
      name: p.name || p.product_name || p.title || "Produk",
      variant: p.variant || p.duration || p.description || "Private",
      cat: p.category || p.category_name || p.type || "Aplikasi Premium",
      sell: (Number(p.cost_price ?? p.price ?? p.modal ?? 0)) + 8000,
      stock: Number(p.stock_count ?? p.stock ?? p.stok ?? 0),
    })).filter((x: any) => x.slug);
    return NextResponse.json({ products: mapped });
  } catch (e: any) {
    return NextResponse.json({ products: [], error: e.message }, { status: 500 });
  }
}
