"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, Wallet, Copy, History } from "lucide-react";

export function WalletCard() {
  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] p-8 text-white border-none shadow-2xl shadow-[#8B5CF6]/30 relative overflow-hidden rounded-[2rem]">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl" />
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-10">
            <div className="space-y-1">
              <p className="text-white/70 text-xs font-bold uppercase tracking-widest">Ваш баланс</p>
              <div className="flex items-baseline gap-2">
                <h2 className="text-5xl font-black tracking-tight">1,240.50</h2>
                <span className="text-lg font-bold opacity-80">MENTAL</span>
              </div>
            </div>
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
              <Wallet className="h-7 w-7" />
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-black/30 self-start px-4 py-2 rounded-xl w-fit backdrop-blur-md border border-white/10">
            <span className="text-xs font-mono font-bold tracking-wider">EQB...4v2n</span>
            <Copy className="h-4 w-4 opacity-60 cursor-pointer hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Button className="h-14 rounded-2xl bg-card hover:bg-accent text-foreground border-none shadow-sm flex items-center justify-center gap-2">
          <div className="p-1.5 bg-emerald-500/10 rounded-lg">
            <ArrowDownLeft className="h-5 w-5 text-emerald-500" />
          </div>
          <span className="font-bold">Пополнить</span>
        </Button>
        <Button className="h-14 rounded-2xl bg-card hover:bg-accent text-foreground border-none shadow-sm flex items-center justify-center gap-2">
          <div className="p-1.5 bg-orange-500/10 rounded-lg">
            <ArrowUpRight className="h-5 w-5 text-orange-500" />
          </div>
          <span className="font-bold">Вывести</span>
        </Button>
      </div>

      <div className="bg-card rounded-2xl p-4 shadow-sm border-none">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold flex items-center gap-2">
            <History className="h-4 w-4 text-primary" />
            История транзакций
          </h3>
          <Button variant="link" className="text-primary text-xs h-auto p-0 font-semibold">Все</Button>
        </div>
        
        <div className="space-y-4">
          {[
            { label: "Получено от ленты", amount: "+45.00", type: "in", date: "Сегодня, 14:20" },
            { label: "Подписка на специалиста", amount: "-120.00", type: "out", date: "Вчера, 18:45" },
          ].map((tx, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${tx.type === 'in' ? 'bg-emerald-500/10' : 'bg-muted'}`}>
                  {tx.type === 'in' ? <ArrowDownLeft className="h-4 w-4 text-emerald-500" /> : <ArrowUpRight className="h-4 w-4 text-muted-foreground" />}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">{tx.label}</span>
                  <span className="text-[10px] text-muted-foreground">{tx.date}</span>
                </div>
              </div>
              <span className={`text-sm font-bold ${tx.type === 'in' ? 'text-emerald-500' : 'text-foreground'}`}>
                {tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
