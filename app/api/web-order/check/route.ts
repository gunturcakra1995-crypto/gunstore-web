import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
const VPS = "http://103.150.61.111:3001";
export async function POST(req: Request) {
  const body = await req.json().catch(()=>({}));
  const r = await fetch(VPS + "/api/web-order/check", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(body) });
  const j = await r.json().catch(()=>({}));
  return NextResponse.json(j);
}
