"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, Wallet, Copy, History } from "lucide-react";

export function WalletCard() {
  return (
    <div className="space-y-5">
      <Card className="bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9] p-8 text-white border-none shadow-[0_20px_50px_rgba(139,92,246,0.3)] relative overflow-hidden rounded-[2.5rem]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/20 rounded-full -ml-24 -mb-24 blur-[60px]" />
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-12">
            <div className="space-y-1.5">
              <p className="text-white/60 text-[11px] font-black uppercase tracking-[0.2em]">Ваш баланс</p>
              <div className="flex items-baseline gap-2.5">
                <h2 className="text-5xl font-black tracking-tighter italic">1,240.50</h2>
                <span className="text-lg font-black opacity-70 tracking-tight">MENTAL</span>
              </div>
            </div>
            <div className="p-4 bg-white/15 rounded-2xl backdrop-blur-xl border border-white/10 shadow-lg">
              <Wallet className="h-8 w-8 text-white" />
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-black/40 self-start px-5 py-2.5 rounded-2xl w-fit backdrop-blur-xl border border-white/5 shadow-inner">
            <span className="text-xs font-mono font-black tracking-[0.15em] text-white/90">EQB...4v2n</span>
            <Copy className="h-4 w-4 text-white/40 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Button className="h-16 rounded-[1.5rem] bg-card hover:bg-muted text-foreground border border-border/40 shadow-sm flex items-center justify-center gap-3 group transition-all duration-300">
          <div className="p-2 bg-emerald-500/10 rounded-xl group-hover:scale-110 transition-transform">
            <ArrowDownLeft className="h-6 w-6 text-emerald-500" />
          </div>
          <span className="font-black text-[15px] tracking-tight">Пополнить</span>
        </Button>
        <Button className="h-16 rounded-[1.5rem] bg-card hover:bg-muted text-foreground border border-border/40 shadow-sm flex items-center justify-center gap-3 group transition-all duration-300">
          <div className="p-2 bg-[#F59E0B]/10 rounded-xl group-hover:scale-110 transition-transform">
            <ArrowUpRight className="h-6 w-6 text-[#F59E0B]" />
          </div>
          <span className="font-black text-[15px] tracking-tight">Вывести</span>
        </Button>
      </div>
    </div>
  );
}
