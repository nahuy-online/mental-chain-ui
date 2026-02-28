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
    <div className="flex flex-col items-center space-y-3 min-w-[84px]">
      <div className={cn(
        "relative rounded-full p-[3px] transition-all duration-500",
        active ? "bg-gradient-to-tr from-[#8B5CF6] to-[#C084FC] scale-110 shadow-lg shadow-[#8B5CF6]/20" : "bg-muted/50"
      )}>
        <Avatar className="h-16 w-16 border-[3px] border-background ring-offset-background">
          <AvatarImage src={image} className="object-cover" />
          <AvatarFallback className="bg-muted text-muted-foreground font-bold">{name[0]}</AvatarFallback>
        </Avatar>
        {online && (
          <span className="absolute bottom-0.5 right-0.5 h-4 w-4 rounded-full border-2 border-background bg-emerald-500 shadow-sm" />
        )}
      </div>
      <span className={cn(
        "text-[11px] font-bold text-center leading-tight truncate w-20 px-1 tracking-tight",
        active ? "text-foreground" : "text-muted-foreground/80"
      )}>
        {name}
      </span>
    </div>
  );
}
