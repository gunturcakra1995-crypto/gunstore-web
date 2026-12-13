import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
export const dynamic = "force-dynamic";
export async function GET(){ try{ const brands = await db.brand.findMany({ orderBy:{ name:"asc" } }); return NextResponse.json({ brands }); }catch(e){ return NextResponse.json({ brands: [] }); } }
