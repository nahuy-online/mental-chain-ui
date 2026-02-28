"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ImagePlus, Hash, Send, Sparkles } from "lucide-react";

export function CreateDispatch() {
  return (
    <Card className="fixed bottom-[72px] left-4 right-4 z-40 bg-card/95 backdrop-blur shadow-2xl border-primary/20 p-4 rounded-2xl animate-in slide-in-from-bottom-8 duration-500">
      <div className="flex flex-col space-y-4">
        <div className="relative">
          <Textarea 
            placeholder="Что у вас на душе?" 
            className="min-h-[100px] bg-muted/50 border-none resize-none rounded-xl focus-visible:ring-primary text-sm p-3"
          />
          <div className="absolute top-2 right-2">
            <Sparkles className="h-4 w-4 text-primary animate-pulse" />
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-primary rounded-xl">
              <ImagePlus className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-primary rounded-xl">
              <Hash className="h-5 w-5" />
            </Button>
          </div>
          
          <Button className="bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 rounded-2xl px-8 h-12 font-bold flex gap-2 shadow-lg shadow-[#8B5CF6]/20">
            Отправить посыл
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
