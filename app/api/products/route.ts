import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET() {
  const all = Object.keys(process.env).sort();
  return NextResponse.json({
    totalEnv: all.length,
    hasVercelEnv: all.filter((k) => k.startsWith("VERCEL")),
    hasKhilmi: all.filter((k) => k.includes("KHILMI") || k.includes("VIP")),
    sample: all.slice(0, 20),
  });
}
