import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
export async function GET(){ const brands = await db.brand.findMany({ orderBy:{ name:"asc" } }); return NextResponse.json({ brands }); }
