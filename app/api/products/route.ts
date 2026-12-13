import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const f = path.join(process.cwd(), "public/products.json");
    const j = JSON.parse(fs.readFileSync(f, "utf8"));
    return NextResponse.json(j);
  } catch (e: any) {
    return NextResponse.json({ products: [], debug: "NO_FILE_" + e.message });
  }
}
