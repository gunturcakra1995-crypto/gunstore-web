import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";
export function Button({ className, ...p }: ButtonHTMLAttributes<HTMLButtonElement>) { return <button className={cn("inline-flex items-center justify-center rounded-full bg-champagne px-5 py-2.5 text-sm font-semibold text-black", className)} {...p} />; }
