
"use client";
import Image from "next/image";
import { 【entity-SiNetflix¦canonical_name=netflix】, SiSpotify, SiCanva, SiYoutube, SiApple, SiOpenai } from "react-icons/si";
const ICON_MAP: Record<string, any> = { 【entity-netflix¦canonical_name=netflix】: 【entity-SiNetflix¦canonical_name=netflix】, 【entity-spotify¦canonical_name=spotify】: SiSpotify, canva: SiCanva, youtube: SiYoutube, " apple-music": SiApple, chatgpt: SiOpenai };
function isDark(hex:string){ const h=(hex||"#C9A227").replace("#",""); const r=parseInt(h.substring(0,2),16), g=parseInt(h.substring(2,4),16), b=parseInt(h.substring(4,6),16); return (0.299*r+0.587*g+0.114*b)/255 < 0.35; }
export default function BrandTile({ brand, name, size=72, large=false }: { brand?: any, name?: string, size?: number, large?: boolean }){
  const slug = brand?.slug || (name||"").toLowerCase().replace(/[^a-z0-9]/g,"-");
  const label = brand?.name || name || "?";
  const color = brand?.color || "#C9A227";
  const logoColor = brand?.logoColor || (isDark(color) ? "#FFFFFF" : color);
  const glow = color.toLowerCase()==="#000000" ? "#C9A227" : color;
  const IconComp = ICON_MAP[slug];
  const s = large ? 110 : size;
  return (
    <div style={{ position:"relative", width:s, height:s, borderRadius:16, background:"linear-gradient(135deg, rgba(255,255,255,.08), #0a0a0a)", border:"1px solid "+glow+"55", boxShadow:"0 0 20px "+glow+"33", display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden", flexShrink:0 }}>
      {large && <><span style={{ position:"absolute", top:8, left:12, width:4, height:4, borderRadius:999, background:logoColor, opacity:.8 }} /><span style={{ position:"absolute", bottom:10, right:14, width:3, height:3, borderRadius:999, background:"#fff", opacity:.6 }} /></>}
      {brand?.logo ? <Image src={brand.logo} alt={label} width={s} height={s} sizes={large?"(max-width: 768px) 110px, 120px":"(max-width: 768px) 72px, 72px"} style={{ width:s*0.7, height:s*0.7, objectFit:"contain" }} /> : IconComp ? <IconComp size={s*0.5} color={logoColor} /> : <span style={{ fontSize:s*0.4, fontWeight:800, color:logoColor }}>{label[0]||"?"}</span>}
    </div>
  );
}
