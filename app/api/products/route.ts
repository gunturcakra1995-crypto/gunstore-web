import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET() {
  const key = process.env.KHILMI_API_KEY || process.env.VIP_API_KEY || "";
  const allKeys = Object.keys(process.env).filter((k) => k.includes("KHILMI") || k.includes("VIP") || k.includes("API"));
  return NextResponse.json({
    hasKey: !!key,
    keyLen: key.length,
    keyPrefix: key.slice(0, 9),
    envKeys: allKeys,
    hint: key ? "key ada, cek prefix harus vips_live" : "key kosong di Vercel",
  });
}
