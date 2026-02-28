"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface SpecialistAvatarProps {
  name: string;
  image: string;
  online?: boolean;
  active?: boolean;
}

export function SpecialistAvatar({ name, image, online, active }: SpecialistAvatarProps) {
  return (
    <div className="flex flex-col items-center space-y-3.5 min-w-[92px]">
      <div className={cn(
        "relative rounded-full p-[4px] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]",
        active 
          ? "bg-gradient-to-tr from-[#8B5CF6] via-[#A855F7] to-[#D946EF] scale-110 shadow-[0_10px_30px_rgba(139,92,246,0.4)]" 
          : "bg-muted/40 hover:bg-muted/80"
      )}>
        <Avatar className="h-16 w-16 border-[4px] border-background ring-offset-background">
          <AvatarImage src={image} className="object-cover" />
          <AvatarFallback className="bg-muted text-muted-foreground/60 font-black text-xl">{name[0]}</AvatarFallback>
        </Avatar>
        {online && (
          <span className="absolute bottom-1 right-1 h-4.5 w-4.5 rounded-full border-[3px] border-background bg-emerald-500 shadow-lg" />
        )}
      </div>
      <span className={cn(
        "text-[12px] font-black text-center leading-tight truncate w-20 px-1 tracking-tighter transition-colors",
        active ? "text-foreground" : "text-muted-foreground/50"
      )}>
        {name}
      </span>
    </div>
  );
}
