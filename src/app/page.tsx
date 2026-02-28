"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SpecialistsRow } from "@/components/specialists/specialists-row";
import { DispatchCard } from "@/components/feed/dispatch-card";
import { CreateDispatch } from "@/components/feed/create-dispatch";
import { BottomNav } from "@/components/navigation/bottom-nav";
import { ProfileHeader } from "@/components/profile/profile-header";
import { ThemeSwitcher } from "@/components/profile/theme-switcher";
import { WalletCard } from "@/components/wallet/wallet-card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Trophy, ChevronRight, Verified } from "lucide-react";

export default function MentalChainApp() {
  const [activeTab, setActiveTab] = useState("feed");

  return (
    <main className="min-h-screen bg-background pb-32 max-w-md mx-auto relative shadow-2xl ring-1 ring-border">
      {activeTab === "feed" && (
        <div className="space-y-0">
          <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md px-6 py-6 border-b border-border/50">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black italic tracking-tighter text-[#8B5CF6]">MENTAL CHAIN</h1>
              <div className="bg-[#8B5CF6]/10 text-[#8B5CF6] px-3 py-1 rounded-full text-xs font-bold border border-[#8B5CF6]/20">
                BETA
              </div>
            </div>
          </header>

          <section className="bg-muted/30 pb-2">
            <div className="px-6 py-4 flex items-center justify-between">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">Топ специалистов</h2>
              <button className="text-[#8B5CF6] text-xs font-bold">Все</button>
            </div>
            <SpecialistsRow />
          </section>

          <Tabs defaultValue="foryou" className="w-full">
            <TabsList className="w-full justify-start px-6 h-14 bg-background border-b rounded-none sticky top-[89px] z-20 gap-8">
              <TabsTrigger value="foryou" className="relative h-14 rounded-none border-b-2 border-transparent data-[state=active]:border-[#8B5CF6] data-[state=active]:bg-transparent data-[state=active]:shadow-none font-bold px-0 text-sm">Рекомендации</TabsTrigger>
              <TabsTrigger value="following" className="relative h-14 rounded-none border-b-2 border-transparent data-[state=active]:border-[#8B5CF6] data-[state=active]:bg-transparent data-[state=active]:shadow-none font-bold px-0 text-sm">Подписки</TabsTrigger>
              <TabsTrigger value="favorites" className="relative h-14 rounded-none border-b-2 border-transparent data-[state=active]:border-[#8B5CF6] data-[state=active]:bg-transparent data-[state=active]:shadow-none font-bold px-0 text-sm">Избранное</TabsTrigger>
            </TabsList>
            <TabsContent value="foryou" className="p-4 space-y-4 m-0">
              <DispatchCard 
                author={{
                  name: "Дмитрий П.",
                  role: "Клинический психолог",
                  avatar: "https://i.pravatar.cc/150?u=dima",
                  verified: true
                }}
                title="Как справиться с выгоранием?"
                content="Выгорание — это не просто усталость, а состояние глубокого эмоционального и физического истощения. Важно вовремя заметить сигналы..."
                likes={124}
                comments={18}
                views={1420}
                image="https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=800"
              />
              <DispatchCard 
                author={{
                  name: "Елена В.",
                  role: "Гештальт-терапевт",
                  avatar: "https://i.pravatar.cc/150?u=elena"
                }}
                title="Искусство маленьких шагов"
                content="Мы часто хотим перемен здесь и сейчас. Но истинные изменения происходят постепенно. Каждый маленький шаг приближает вас к цели..."
                likes={89}
                comments={12}
                views={940}
              />
            </TabsContent>
          </Tabs>

          <CreateDispatch />
        </div>
      )}

      {activeTab === "profile" && (
        <div className="animate-in fade-in duration-300">
          <ProfileHeader />
          
          <div className="px-6 space-y-4">
            <ThemeSwitcher />
            
            <div className="space-y-3 bg-card rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <Label className="text-sm font-bold">Профессиональный режим</Label>
                  <span className="text-xs text-muted-foreground">Доступ к инструментам специалиста</span>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <Label className="text-sm font-bold">Верификация 18+</Label>
                  <span className="text-xs text-muted-foreground">Статус подтвержден</span>
                </div>
                <div className="bg-emerald-500/10 p-1 rounded-full">
                  <Verified className="h-5 w-5 text-emerald-500" />
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-4 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Финансы и NFT</h3>
              <WalletCard />
              
              <div className="pt-2">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Trophy className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">NFT Прогресс</span>
                      <span className="text-xs text-muted-foreground">Уровень 4: Ментальный проводник</span>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 pb-4">
              <div className="bg-card p-4 rounded-2xl shadow-sm border border-border text-center">
                <span className="text-2xl font-bold text-primary">12</span>
                <p className="text-[10px] text-muted-foreground font-medium uppercase mt-1">Клиентов</p>
              </div>
              <div className="bg-card p-4 rounded-2xl shadow-sm border border-border text-center">
                <span className="text-2xl font-bold text-primary">4.9</span>
                <p className="text-[10px] text-muted-foreground font-medium uppercase mt-1">Рейтинг</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {["communities", "tracker", "chats"].includes(activeTab) && (
        <div className="flex flex-col items-center justify-center h-[70vh] p-8 text-center space-y-4">
          <div className="p-6 bg-muted rounded-full">
            <Sparkles className="h-12 w-12 text-primary animate-pulse" />
          </div>
          <h2 className="text-xl font-bold">Раздел "{activeTab === 'communities' ? 'Сообщества' : activeTab === 'tracker' ? 'Трекер' : 'Чаты'}"</h2>
          <p className="text-muted-foreground text-sm">Этот функционал находится в разработке. Скоро здесь появится много интересного!</p>
        </div>
      )}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </main>
  );
}
