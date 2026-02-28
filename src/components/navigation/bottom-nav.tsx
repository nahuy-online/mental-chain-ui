"use client";

import { Home, Users, Smile, MessageSquare, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const navItems = [
    { id: "feed", label: "Лента", icon: Home },
    { id: "communities", label: "Сообщества", icon: Users },
    { id: "tracker", label: "Трекер", icon: Smile },
    { id: "chats", label: "Чаты", icon: MessageSquare },
    { id: "profile", label: "Профиль", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-t border-border pb-safe">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex flex-col items-center justify-center flex-1 space-y-1.5 transition-all duration-300",
                isActive ? "text-[#8B5CF6] translate-y-[-2px]" : "text-muted-foreground/60 hover:text-foreground"
              )}
            >
              <div className={cn(
                "p-2 rounded-2xl transition-all duration-300",
                isActive && "bg-[#8B5CF6]/10 shadow-inner"
              )}>
                <Icon className={cn("h-6 w-6", isActive ? "stroke-[2.5px]" : "stroke-2")} />
              </div>
              <span className={cn(
                "text-[10px] font-bold leading-none tracking-wide transition-opacity",
                isActive ? "opacity-100" : "opacity-0"
              )}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
