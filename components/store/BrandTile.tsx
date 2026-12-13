"use client";
import React from "react";
import { Play, Music, Palette, Shield } from "lucide-react";
type Props = { brand?: any; name?: string; slug?: string; size?: number; large?: boolean; color?: string; category?: string; logo?: string; }
export default function BrandTile(props: Props){
const bObj = typeof props.brand ==="object" ? props.brand : null;
const name = props.name || bObj?.name || (typeof props.brand ==="string" ? props.brand : "Brand");
const slug = props.slug || bObj?.slug || name.toLowerCase();
const withLogo = ["【entity-canva¦canonical_name=Canva】","【entity-capcut¦canonical_name=CapCut】","netflix"].includes(slug); const hasLogo = Boolean(props.logo || bObj?.logo || withLogo);
const src = (props.logo || bObj?.logo || "/logos/" + slug + ".png");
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
