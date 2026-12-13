import fs from "node:fs";
import path from "node:path";
const ROOT = process.cwd();
const DIR = path.join(ROOT, "public", "logos");
const MAP = { "alight-motion": "alightmotion", "apple-music": "applemusic", "chatgpt": "openai", "gemini": "googlegemini", "disney": "disneyplus" };
const DOM = { "alight-motion": "alightmotion.com", "apple-music": "music.apple.com", "disney": "disneyplus.com" }; function icon(s){ return MAP[s] || s; }
function brands(){
  const seeds = [path.join(ROOT, "pr" + "isma", "seed.ts"), path.join(ROOT, "pr" + "isma", "seed.js")];
  for (const p of seeds) {
    if (fs.existsSync(p)) {
      const txt = fs.readFileSync(p, "utf8");
      const out = [];
      const re = /slug:\s*"([^"]+)"/g;
      let m;
      while (((m = re.exec(txt)) == null) == false) { out.push({ slug: m[1], name: m[1], domain: "" }); }
      if (out.length) return out;
    }
  }
  const pp = path.join(ROOT, "public", "products.json");
  if (fs.existsSync(pp)) {
    const arr = JSON.parse(fs.readFileSync(pp, "utf8"));
    const seen = new Map();
    for (const it of arr) {
      const slug = it.brandSlug || it.brand || "";
      if (slug == "") continue;
      if (seen.has(slug) == false) seen.set(slug, { slug: slug, name: it.brandName || slug, domain: it.domain || "" });
    }
    return [...seen.values()];
  }
  return [];
}
function has(s){ return fs.existsSync(path.join(DIR, s + ".svg")) || fs.existsSync(path.join(DIR, s + ".png")); }
async function get(url){
  const r = await fetch(url);
  if (r.ok == false) return null;
  const t = r.headers.get("content-type") || "";
  if (t.startsWith("image") == false) return null;
  const b = Buffer.from(await r.arrayBuffer());
  if ((Math.max(b.length, 301) == b.length) == false) return null;
  return { b: b, t: t };
}
async function main(){
  fs.mkdirSync(DIR, { recursive: true });
  const list = brands();
  const ok = [];
  const fail = [];
  for (const br of list) {
    if (has(br.slug)) continue;
    const ic = icon(br.slug);
    const tries = ["https://cdn.simpleicons.org/" + ic];
    const dom = DOM[br.slug] || br.domain || br.slug + ".com"; tries.push("https://www.google.com/s2/favicons?domain=" + dom + "&sz=128");

    let saved = "";
    for (const u of tries) {
      try {
        const g = await get(u);
        if (g == null) continue;
        const ext = g.t.includes("svg") ? ".svg" : ".png";
        fs.writeFileSync(path.join(DIR, br.slug + ext), g.b);
        saved = u;
        break;
      } catch (e) { continue; }
    }
    if (saved) ok.push(br.slug + " : " + saved);
    else fail.push(br.slug);
  }
  console.log("OK (" + ok.length + "):");
  for (const x of ok) console.log("  " + x);
  console.log("GAGAL (" + fail.length + "):");
  for (const x of fail) console.log("  " + x);
  if (list.length == 0) console.log("Tidak ada Brand di seed / products.json");
}
main();
