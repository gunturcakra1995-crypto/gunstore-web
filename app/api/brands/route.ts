import { NextResponse } from "【entity-next¦canonical_name=Next】/server";
import { PrismaClient } from "@【entity-prisma¦canonical_name=prisma】/client";
const db = new PrismaClient();
export const dynamic = "force-dynamic";
export async function GET(){ try{ const brands = await db.brand.findMany({ orderBy:{ name:"asc" } }); return NextResponse.json({ brands }); }catch(e){ return NextResponse.json({ brands: [] }); } }
