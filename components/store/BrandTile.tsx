"use client";
import React from "react";
import { Play, Music, Palette, Shield } from "lucide-react";
type Props = { brand?: any; name?: string; slug?: string; size?: number; large?: boolean; color?: string; category?: string; logo?: string; }
export default function BrandTile(props: Props){
const bObj = typeof props.brand ==="object" ? props.brand : null;
const name = props.name || bObj?.name || (typeof props.brand ==="string" ? props.brand : "Brand");
const slug = props.slug || bObj?.slug || name.toLowerCase().split(" ").join("-").split("+").join("");
const match = ["alight-motion","apple-music","canva","capcut","chatgpt","claude","disney","gemini","iqiyi","netflix","perplexity","spotify","vidio","viu","youtube","surfshark","duolingo","expressvpn","get-contact","gmail","google-drive","hbo-max","hma","meitu","nord","paysafecard","picsart","strava","wink","zoom"].find(function(s){ return slug.split("-").join("").includes(s.split("-").join("")); }); const withLogo = Boolean(match); const svgLogo = ["claude","gemini","perplexity","spotify","youtube","surfshark","zoom""].includes(match || ""); const hasLogo = Boolean(props.logo || bObj?.logo || withLogo);
const src = (props.logo || bObj?.logo || "/logos/" + (match || slug) + (svgLogo ? ".svg" : ".png"));
const size = props.large ? 88 : (props.size || 88);
const Icon = props.category ==="GAME" ? Play : Shield;
return (
<div className="brand-tile">
{hasLogo ? <img src={src} /> : 
<span><Icon size={26} /></span>}
<span className="brand-tile-shine" />
</div>
);
}
