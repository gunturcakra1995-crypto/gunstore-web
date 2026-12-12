import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";
export function Input({ className, ...p }: InputHTMLAttributes<HTMLInputElement>) { return <input className={cn("w-full rounded-xl border border-white/10 bg-obsidian-800 px-3 py-2.5 text-sm text-white", className)} {...p} />; }
