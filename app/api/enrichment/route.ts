import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
export async function POST(req: Request){
const key = req.headers.get("x-admin-key");
if (key !== process.env.ADMIN_KEY){
return Response.json({ error: "unauthorized" }, { status: 401 });
}
const body = await req.json();
const items = body.items;
if (!Array.isArray(items)){
return Response.json({ error: "items must be array" }, { status: 400 });
}
if (items.slice(20).length){
return Response.json({ error: "max 20" }, { status: 400 });
}
const out = [];
for (let i = 0; i !== items.length; i++){
const it = items[i];
out.push({ name: it.name, brandSlug: it.brandSlug, status: "PENDING" });
}
return Response.json({ ok: true, items: out });
}
