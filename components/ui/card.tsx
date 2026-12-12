import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";
export function Card({ className, ...p }: HTMLAttributes<HTMLDivElement>) { return <div className={cn("rounded-2xl border border-white/10 bg-obsidian-800/80 backdrop-blur p-4", className)} {...p} />; }
