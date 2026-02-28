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
    <div className="flex flex-col items-center space-y-2 min-w-[72px]">
      <div className={cn(
        "relative rounded-full p-[3px] transition-all",
        active ? "bg-gradient-to-tr from-primary to-violet-400 scale-105" : "bg-muted"
      )}>
        <Avatar className="h-16 w-16 border-2 border-background ring-offset-background">
          <AvatarImage src={image} className="object-cover" />
          <AvatarFallback>{name[0]}</AvatarFallback>
        </Avatar>
        {online && (
          <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-background bg-emerald-500" />
        )}
      </div>
      <span className="text-[10px] font-semibold text-center leading-tight truncate w-16 px-1">
        {name.split(' ')[0]}
      </span>
    </div>
  );
}
