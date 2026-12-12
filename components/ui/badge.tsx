import { cn } from "@/lib/utils";
export function Badge({ children, className }: { children: React.ReactNode; className?: string }) { return <span className={cn("inline-flex rounded-full bg-champagne/15 text-champagne px-2.5 py-1 text-[11px] font-bold", className)}>{children}</span>; }
