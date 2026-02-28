"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Heart, MessageCircle, Eye, MoreHorizontal, CheckCircle2 } from "lucide-react";

interface DispatchCardProps {
  author: {
    name: string;
    role: string;
    avatar: string;
    verified?: boolean;
  };
  title: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  views: number;
}

export function DispatchCard({ author, title, content, image, likes, comments, views }: DispatchCardProps) {
  return (
    <Card className="mb-6 bg-card border border-border/40 shadow-sm overflow-hidden rounded-[2.5rem]">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6 pb-3">
        <div className="flex items-center space-x-4">
          <Avatar className="h-14 w-14 border-2 border-background ring-2 ring-muted/20">
            <AvatarImage src={author.avatar} alt={author.name} />
            <AvatarFallback className="bg-muted text-muted-foreground font-bold text-lg">{author.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[17px] leading-tight tracking-tight">{author.name}</span>
              {author.verified && <CheckCircle2 className="h-4 w-4 text-[#8B5CF6] fill-[#8B5CF6]/10" />}
            </div>
            <span className="text-[11px] font-bold text-muted-foreground/60 tracking-widest uppercase">{author.role}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground/30 hover:text-foreground hover:bg-muted/50 rounded-2xl">
          <MoreHorizontal className="h-6 w-6" />
        </Button>
      </CardHeader>
      <CardContent className="px-7 py-3">
        <h3 className="font-black text-xl mb-3 tracking-tight leading-[1.2] text-foreground">{title}</h3>
        <p className="text-[15px] text-muted-foreground/90 line-clamp-4 leading-relaxed font-medium">{content}</p>
        {image && (
          <div className="mt-6 rounded-[2rem] overflow-hidden aspect-[16/10] bg-muted relative shadow-2xl">
            <img src={image} alt={title} className="object-cover w-full h-full hover:scale-105 transition-transform duration-1000 ease-out" />
          </div>
        )}
      </CardContent>
      <CardFooter className="px-7 py-6 mt-2 border-t border-border/40 flex justify-between items-center bg-muted/5">
        <div className="flex items-center space-x-8">
          <button className="flex items-center space-x-2.5 text-muted-foreground/70 hover:text-[#8B5CF6] transition-all group">
            <div className="p-2.5 rounded-xl group-hover:bg-[#8B5CF6]/10 transition-colors">
              <Heart className="h-6 w-6" />
            </div>
            <span className="text-base font-black tracking-tighter">{likes}</span>
          </button>
          <button className="flex items-center space-x-2.5 text-muted-foreground/70 hover:text-[#8B5CF6] transition-all group">
            <div className="p-2.5 rounded-xl group-hover:bg-[#8B5CF6]/10 transition-colors">
              <MessageCircle className="h-6 w-6" />
            </div>
            <span className="text-base font-black tracking-tighter">{comments}</span>
          </button>
        </div>
        <div className="flex items-center space-x-2 text-muted-foreground/30 font-black">
          <Eye className="h-5 w-5" />
          <span className="text-xs tracking-widest uppercase">{views}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
