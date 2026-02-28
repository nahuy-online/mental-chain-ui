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
    <Card className="mb-4 bg-card border-none shadow-sm overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 pb-2">
        <div className="flex items-center space-x-3">
          <Avatar className="h-10 w-10 border border-border">
            <AvatarImage src={author.avatar} alt={author.name} />
            <AvatarFallback>{author.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-sm leading-tight">{author.name}</span>
              {author.verified && <CheckCircle2 className="h-3 w-3 text-emerald-500 fill-emerald-500/10" />}
            </div>
            <span className="text-xs text-muted-foreground">{author.role}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="px-4 py-2">
        <h3 className="font-bold text-base mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{content}</p>
        {image && (
          <div className="mt-3 rounded-xl overflow-hidden aspect-video bg-muted relative">
            <img src={image} alt={title} className="object-cover w-full h-full" />
          </div>
        )}
      </CardContent>
      <CardFooter className="px-4 py-3 border-t border-border/50 flex justify-between items-center bg-muted/5">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors">
            <Heart className="h-4 w-4" />
            <span className="text-xs font-medium">{likes}</span>
          </button>
          <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors">
            <MessageCircle className="h-4 w-4" />
            <span className="text-xs font-medium">{comments}</span>
          </button>
        </div>
        <div className="flex items-center space-x-1 text-muted-foreground">
          <Eye className="h-4 w-4" />
          <span className="text-xs font-medium">{views}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
