import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@shared/components/ui/avatar";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 group shrink-0">
      <Avatar className="w-8 h-8 sm:w-9 sm:h-9 group-hover:scale-105 transition-all duration-300">
        <AvatarImage src="https://avatars.githubusercontent.com/u/104171589?v=4" alt="Rubens Junio" />
        <AvatarFallback className="text-xs font-bold">RJ</AvatarFallback>
      </Avatar>
      <div className="flex flex-col -space-y-0.8">
        <span className="text-foreground font-display text-sm sm:text-base font-semibold tracking-tight">
          rubens<span className="text-primary">junio</span>
        </span>
        <span className="text-muted-foreground text-[9px] sm:text-[10px] font-mono tracking-widest uppercase">
          Software Engineer
        </span>
      </div>
    </Link>
  );
}
