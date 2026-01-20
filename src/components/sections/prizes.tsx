'use client';

import { Trophy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useEvent } from "@/context/event-context";

const PrizeCard = ({ place, color, elevation, glowColor }: {place: string, color: string, elevation: string, glowColor?: string}) => (
  <Card className={cn(
    "prize-card relative bg-gradient-to-br from-card/40 to-card/60 backdrop-blur-md border border-primary/20 text-center transition-all duration-700 ease-out shadow-2xl hover:shadow-3xl w-full min-h-[220px] xs:min-h-[200px] sm:min-h-[240px] md:min-h-[260px] lg:min-h-[280px] p-8 xs:p-6 sm:p-8 md:p-10",
    "hover:bg-gradient-to-br hover:from-card/50 hover:to-card/70 hover:border-primary/30 hover:-translate-y-3 hover:scale-105",
    "before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/10 before:to-accent/10 before:rounded-lg before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-700",
    elevation,
    "group cursor-pointer overflow-hidden"
    )}>
    {/* Enhanced glow effect */}
    <div className={cn("absolute inset-0 bg-gradient-to-br rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10 blur-2xl", glowColor || "from-primary/15 via-accent/10 to-primary/15")} />

    {/* Animated background pattern */}
    <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-700">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 to-transparent animate-pulse" />
    </div>

    <CardHeader className="pb-6 xs:pb-4 sm:pb-6 md:pb-8 relative z-10">
      <div className="mx-auto bg-gradient-to-br from-card/90 to-card p-4 xs:p-3 sm:p-4 md:p-5 rounded-3xl border border-primary/25 shadow-xl w-24 h-24 xs:w-20 xs:h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
        <Trophy className={cn("trophy-icon w-12 h-12 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 drop-shadow-lg", color)} strokeWidth={1.5} />
      </div>
    </CardHeader>
    <CardContent className="pt-3 xs:pt-2 sm:pt-3 md:pt-4 relative z-10">
      <CardTitle className={cn("font-headline text-xl xs:text-lg sm:text-2xl md:text-3xl leading-tight font-bold tracking-wide", color)}>
        {place}
      </CardTitle>
      <div className="mt-4 xs:mt-3 sm:mt-4 md:mt-5 flex justify-center">
        <div className="flex items-center space-x-1 text-muted-foreground/60 group-hover:text-muted-foreground/80 transition-colors duration-500">
          <div className="w-2 h-2 bg-primary/40 rounded-full animate-pulse" />
          <div className="w-2 h-2 bg-primary/40 rounded-full animate-pulse delay-75" />
          <div className="w-2 h-2 bg-primary/40 rounded-full animate-pulse delay-150" />
        </div>
      </div>
    </CardContent>
  </Card>
);

const PrizesSection = () => {
    const { eventSettings } = useEvent();

    const prizesData = [
      {
        place: "1ère Place",
        color: "text-yellow-400 drop-shadow-lg",
        order: "order-2 md:order-2",
        elevation: "translate-y-0 scale-110 md:-translate-y-12 md:scale-115",
        glowColor: "from-yellow-400/20"
      },
      {
        place: "2ème Place",
        color: "text-slate-400 drop-shadow-md",
        order: "order-1 md:order-1",
        elevation: "translate-y-0 md:mt-12",
        glowColor: "from-slate-400/15"
      },
      {
        place: "3ème Place",
        color: "text-amber-600 drop-shadow-md",
        order: "order-3 md:order-3",
        elevation: "translate-y-0 md:mt-12",
        glowColor: "from-amber-600/15"
      },
    ];

  return (
    <section id="prizes" className="py-20 xs:py-16 sm:py-24 md:py-32">
      <div className="container mx-auto px-4 xs:px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center mb-12 xs:mb-8 sm:mb-12 md:mb-16">
          <h2 className="font-headline text-2xl xs:text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
            Des Prix à Gagner
          </h2>
          <p className="mt-4 xs:mt-3 sm:mt-4 md:mt-6 text-base xs:text-sm sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto px-4">
            La compétition sera rude, mais les récompenses en valent la peine.
            Voici ce que les meilleures équipes remporteront.
          </p>
        </div>
        <div className="mt-12 xs:mt-8 sm:mt-16 md:mt-20 grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-3 gap-12 xs:gap-8 sm:gap-12 md:gap-16 lg:gap-20 max-w-7xl mx-auto items-center px-4 xs:px-2 sm:px-4 relative">
          {/* Decorative background elements */}
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>
            {prizesData.map((prize) => (
                <div key={prize.place} className={cn("flex justify-center", prize.order)}>
                    <PrizeCard
                        place={prize.place}
                        color={prize.color}
                        elevation={prize.elevation}
                        glowColor={prize.glowColor}
                    />
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default PrizesSection;
