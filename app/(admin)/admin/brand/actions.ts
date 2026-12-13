"use server";
import { cookies } from "next/headers";
import { put } from "@vercel/blob";
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
export async function requireAdmin(){ const c = await cookies(); const token = c.get("admin_session")?.value; if(!process.env.ADMIN_SESSION_TOKEN || token !== process.env.ADMIN_SESSION_TOKEN) throw new Error("Unauthorized - bukan admin"); }
export async function getBrands(){ await requireAdmin(); return db.brand.findMany({ orderBy:{ name:"asc" } }); }
export async function updateBrand(formData: FormData){ await requireAdmin(); const id = String(formData.get("id")); const color = String(formData.get("color")); const logoColor = String(formData.get("logoColor")); const keywords = String(formData.get("keywords")).split(",").map(s=>s.trim()).filter(Boolean); await db.brand.update({ where:{id}, data:{ color, logoColor, keywords } }); }
export async function uploadBrandLogo(formData: FormData){ await requireAdmin(); const slug = String(formData.get("slug")); const file = formData.get("file") as File; if(!file || file.size===0) throw new Error("File kosong"); const blob = await put("logos/"+slug+".webp", file, { access:"public", contentType:"image/webp" }); await db.brand.update({ where:{slug}, data:{ logo: blob.url } }); return blob.url; }
