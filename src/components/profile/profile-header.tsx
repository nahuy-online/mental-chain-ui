"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Share2, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProfileHeader() {
  return (
    <div className="flex flex-col items-center p-6 space-y-4">
      <div className="relative">
        <Avatar className="h-24 w-24 border-4 border-background ring-2 ring-primary/20">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>MC</AvatarFallback>
        </Avatar>
        <div className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground rounded-full p-1.5 border-2 border-background shadow-lg">
          <CheckCircle2 className="h-4 w-4" />
        </div>
      </div>
      
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-bold tracking-tight">Александр Волков</h2>
        <p className="text-muted-foreground text-sm font-medium">Практикующий психолог</p>
      </div>

      <div className="flex items-center gap-2">
        <Badge variant="secondary" className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
          Verified 18+
        </Badge>
        <Badge variant="outline" className="px-3 py-1 rounded-full text-xs font-semibold">
          Pro Mode
        </Badge>
      </div>

      <div className="flex w-full gap-3 pt-4">
        <Button className="flex-1 rounded-2xl h-12 font-bold bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 shadow-lg shadow-[#8B5CF6]/20">
          Редактировать
        </Button>
        <Button variant="outline" size="icon" className="rounded-2xl h-12 w-12 border-border/60 bg-card">
          <Share2 className="h-5 w-5" />
        </Button>
        <Button variant="outline" size="icon" className="rounded-2xl h-12 w-12 border-border/60 bg-card">
          <Settings className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
