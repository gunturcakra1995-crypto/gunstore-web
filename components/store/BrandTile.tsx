"use client";
import Image from " next/image";
import { useState } from "react";
import * as SimpleIcons from "simple-icons";
function isDark(hex:string){ const h=(hex||"#C9A227").replace("#",""); const r=parseInt(h.substring(0,2),16), g=parseInt(h.substring(2,4),16), b=parseInt(h.substring(4,6),16); return (0.299*r+0.587*g+0.114*b)/255 < 0.35; }
function toPascal(s:string){ return s.split("-").map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(""); }
function getSimpleIcon(slug:string){
  if(slug==="disney") slug="disneyplus";
  if(slug==="gemini") slug="googlegemini";
  if(slug==="apple-music") slug="applemusic";
  const key="Si"+toPascal(slug);
  return (SimpleIcons as any)[key] || null;
}
export default function BrandTile({ brand, name, size=72, large=false }: { brand?: any, name?: string, size?: number, large?: boolean }){
  const slug = brand?.slug || (name||"").toLowerCase().replace(/[^a-z0-9]/g,"-");
  const label = brand?.name || name || "?";
  const color = brand?.color || "#C9A227";
  const [stage,setStage]=useState(0);
  const icon = getSimpleIcon(slug);
  const iconHex = icon ? "#"+icon.hex : color;
  const logoColor = brand?.logoColor || iconHex;
  const glow = color.toLowerCase()==="#000000" ? "#C9A227" : (icon ? iconHex : color);
  const s = large ? 110 : size;
  const box:any = { position:"relative", width:s, height:s, borderRadius:16, background:"#0a0a0a", border:"1px solid "+glow+"55", display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden" };
  const img:any = { width:s*0.7, height:s*0.7, objectFit:"contain" };
  const txt:any = { fontSize:s*0.4, fontWeight:800, color:logoColor };
  if(brand?.logo && stage===0){ return <div style={box}><Image src={brand.logo} alt={label} width={s} height={s} style={img} onError={()=>setStage(1)} /></div>; }
  if(stage<=1){ return <div style={box}><Image src={"/logos/"+slug+".png"} alt={label} width={s} height={s} style={img} onError={()=>setStage(2)} /></div>; }
  if(stage===2){ return <div style={box}><Image src={"/logos/"+slug+".webp"} alt={label} width={s} height={s} style={img} onError={()=>setStage(3)} /></div>; }
  if(stage===3 && icon){ return <div style={box}><svg width={s*0.5} height={s*0.5} viewBox="0 0 24 24" fill={iconHex}><path d={icon.path} /></svg></div>; }
  return <div style={box}><span style={txt}>{label[0]||"?"}</span></div>;
}
