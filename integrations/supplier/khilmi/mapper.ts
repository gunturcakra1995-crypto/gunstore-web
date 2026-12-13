
export type Brand = { id: string; slug: string; name: string; logo: string | null; color: string; logoColor?: string | null; keywords: string[] };
export function titleCase(s:string){ return s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()); }
function esc(s:string){ return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); }
export function matchBrand(rawName:string, brands:Brand[]){
  const norm = " " + rawName.toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim() + " ";
  for(const b of brands){ for(const kw of b.keywords){ if(new RegExp("\\b"+esc(kw.toLowerCase())+"\\b","i").test(norm)) return b; } }
  return null;
}
export function isDark(hex:string){ const h=hex.replace("#",""); const r=parseInt(h.substring(0,2),16), g=parseInt(h.substring(2,4),16), bl=parseInt(h.substring(4,6),16); return (0.299*r+0.587*g+0.114*bl)/255 < 0.35; }
export function getLogoColor(b:Brand){ if(b.logoColor) return b.logoColor; if(isDark(b.color)) return "#FFFFFF"; return b.color; }
export function resolveBrandId(slug:string, brands:Brand[]){ return brands.find(b=>b.slug===slug)?.id ?? null; }
export function extractKhilmiImageCandidate(raw:any){ return raw.image || raw.icon || raw.logo || raw.thumbnail || null; }
const NEED_TARGET = [" netflix"," spotify","youtube"," disney","viu"," vidio"];
export function parseProduct(raw:any, brands:Brand[]=[]){
  const rawName = String(raw.name||"").trim();
  let name = rawName.replace(/\b(\d+)\s*DAY\b/gi,"$1 Hari").replace(/\b(\d+)\s*BULAN\b/gi,"$1 Bulan").replace(/\b(\d+)\s*TAHUN\b/gi,"$1 Tahun");
  const m = name.match(/^(.*?)\s+(\d+\s+(Hari|Bulan|Tahun).*?)$/i);
  let base = name, variant = "";
  if(m){ base=m[1].trim(); variant=m[2].trim(); }
  const brand = matchBrand(rawName, brands);
  if(brand) base = brand.name; else base = titleCase(base.replace(/HEAD/gi,"").trim() || base);
  const isHead = /HEAD/i.test(rawName);
  const requiresTarget = brand ? NEED_TARGET.includes(brand.slug) : / netflix| spotify|youtube| disney|viu| vidio/i.test(rawName);
  return { id:String(raw.id||raw.slug||""), slug:String(raw.slug||raw.id||""), rawName, displayName: formatDisplayName(base), variant:variant||"Private", isHead, headInfo:isHead?"Akun utama (Head) - privasi penuh, bukan sharing":"", cat:raw.cat||raw.category||"Aplikasi Premium", sell:Number(raw.sell ?? raw.price ?? 0), stock:Number(raw.stock ?? 0), brand, brandSlug: brand?brand.slug:null, brandId: brand?brand.id:null, needsLogo: !brand, khilmiImageCandidate: extractKhilmiImageCandidate(raw), requiresTarget };
}
export function groupProducts(list:any[], brands:Brand[]=[]){
  const map = new Map<string, any>();
  for(const p of list){ const parsed = parseProduct(p, brands); const key = (parsed.brandSlug || parsed.displayName).toLowerCase(); if(!map.has(key)){ map.set(key,{ ...parsed, variants:[parsed], minSell:parsed.sell, totalStock:parsed.stock }); } else { const g=map.get(key); g.variants.push(parsed); g.minSell=Math.min(g.minSell,parsed.sell); g.totalStock+=parsed.stock; } }
  return Array.from(map.values());
}
export function getChannels(){ return [{id:"qris",name:"QRIS",desc:"Semua e-wallet & bank",icon:"📱"}]; }
export function formatDisplayName(raw: string){
var t=raw.trim();
var p=t.split(" ");
var o="";
for(var i=0;i!=p.length;i++){
var w=p[i];
var l=w.toLowerCase();
if(l==="capcut")w="CapCut";
else if(l==="vpn")w="VPN";
else if(l==="vip")w="VIP";
else w=w.charAt(0).toUpperCase()+w.slice(1).toLowerCase();
o+=w+" ";
}
o=o.trim();
if(o==="Alightmotion")o="Alight Motion";
if(o==="Vpn Surfshark")o="Surfshark VPN";
return o;
}
