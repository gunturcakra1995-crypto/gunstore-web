"use client";
import React from "react";
const BRANDS = [
{ name: "Canva", logo: "/logos/canva.png" },
{ name: "CapCut", logo: "/logos/capcut.png" },
{ name: "Netflix", logo: "/logos/netflix.png" },
];
export default function BrandMarquee(){
return (
<div className="brand-marquee">
<div className="brand-marquee-track">
{BRANDS.map((b) => (
<span key={b.name} className="chip chip-blur">
<img src={b.logo} />
{b.name}
</span>
))}
</div>
</div>
);
}
