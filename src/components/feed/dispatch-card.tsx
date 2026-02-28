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
    <Card className="mb-6 bg-card border border-border/40 shadow-sm overflow-hidden rounded-[2rem]">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6 pb-3">
        <div className="flex items-center space-x-4">
          <Avatar className="h-12 w-12 border-2 border-background ring-2 ring-muted/20">
            <AvatarImage src={author.avatar} alt={author.name} />
            <AvatarFallback className="bg-muted text-muted-foreground font-bold">{author.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[15px] leading-tight tracking-tight">{author.name}</span>
              {author.verified && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500/10" />}
            </div>
            <span className="text-xs font-medium text-muted-foreground/70 tracking-wide uppercase">{author.role}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground/40 hover:text-foreground hover:bg-muted/50 rounded-xl">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="px-6 py-3">
        <h3 className="font-black text-lg mb-2.5 tracking-tight leading-snug">{title}</h3>
        <p className="text-[14px] text-muted-foreground/80 line-clamp-3 leading-relaxed font-medium">{content}</p>
        {image && (
          <div className="mt-5 rounded-[1.5rem] overflow-hidden aspect-[16/10] bg-muted relative shadow-inner">
            <img src={image} alt={title} className="object-cover w-full h-full hover:scale-105 transition-transform duration-700" />
          </div>
        )}
      </CardContent>
      <CardFooter className="px-6 py-5 mt-2 border-t border-border/40 flex justify-between items-center bg-muted/5">
        <div className="flex items-center space-x-6">
          <button className="flex items-center space-x-2 text-muted-foreground/60 hover:text-[#8B5CF6] transition-all group">
            <div className="p-2 rounded-lg group-hover:bg-[#8B5CF6]/10 transition-colors">
              <Heart className="h-5 w-5" />
            </div>
            <span className="text-sm font-bold tracking-tight">{likes}</span>
          </button>
          <button className="flex items-center space-x-2 text-muted-foreground/60 hover:text-[#8B5CF6] transition-all group">
            <div className="p-2 rounded-lg group-hover:bg-[#8B5CF6]/10 transition-colors">
              <MessageCircle className="h-5 w-5" />
            </div>
            <span className="text-sm font-bold tracking-tight">{comments}</span>
          </button>
        </div>
        <div className="flex items-center space-x-2 text-muted-foreground/40 font-bold">
          <Eye className="h-4 w-4" />
          <span className="text-xs tracking-wider">{views}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
