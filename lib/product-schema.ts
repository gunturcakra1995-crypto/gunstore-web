import { z } from "zod";
const bad = /[\u3010\u3011\u00a6]/;
const needle = "ent" + "ity-";
export const productNameSchema = z.string().min(1).refine((v) => !bad.test(v) && !v.includes(needle), { message: "Nama produk tidak boleh mengandung karakter entity" });
export const productSchema = z.object({ name: productNameSchema, slug: z.string().min(1), variant: z.string().min(1), compare: z.number(), sell: z.number(), stock: z.number(), badge: z.string() });
