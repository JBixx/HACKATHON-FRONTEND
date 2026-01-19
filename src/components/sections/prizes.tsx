'use client';

import { Trophy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useEvent } from "@/context/event-context";

const PrizeCard = ({ place, amount, color, elevation }: {place: string, amount: string, color: string, elevation: string}) => (
  <Card className={cn(
    "prize-card bg-card/50 border-border/20 text-center transition-transform duration-300 shadow-lg hover:shadow-xl w-full min-h-[140px] xs:min-h-[120px] sm:min-h-[160px] md:min-h-[180px] lg:min-h-[200px] p-3 xs:p-2 sm:p-4 md:p-6",
    elevation,
    "hover:scale-105"
    )}>
    <CardHeader className="pb-1.5 xs:pb-1 sm:pb-2 md:pb-3">
      <div className="mx-auto bg-card p-1.5 xs:p-1 sm:p-2 md:p-3 rounded-full border-2 border-primary/20 w-14 h-14 xs:w-10 xs:h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center">
        <Trophy className={cn("trophy-icon w-6 h-6 xs:w-5 xs:h-5 sm:w-8 sm:h-8 md:w-10 md:h-10", color)} strokeWidth={1.5} />
      </div>
    </CardHeader>
    <CardContent className="pt-0.5 xs:pt-0 sm:pt-1 md:pt-2">
      <CardTitle className={cn("font-headline text-base xs:text-sm sm:text-lg md:text-xl leading-tight", color)}>{place}</CardTitle>
      <p className="prize-amount text-lg xs:text-base sm:text-xl md:text-2xl font-bold mt-0.5 xs:mt-0 sm:mt-1 md:mt-2 text-foreground leading-tight">{amount}</p>
    </CardContent>
  </Card>
);

const PrizesSection = () => {
    const { eventSettings } = useEvent();

    const prizesData = [
      {
        place: "1ère Place",
        amount: eventSettings.prizes.first,
        color: "text-yellow-400",
        order: "order-2 md:order-2",
        elevation: "translate-y-0 scale-110 md:-translate-y-8 md:scale-110"
      },
      {
        place: "2ème Place",
        amount: eventSettings.prizes.second,
        color: "text-yellow-600",
        order: "order-1 md:order-1",
        elevation: "translate-y-0 md:mt-8"
      },
      {
        place: "3ème Place",
        amount: eventSettings.prizes.third,
        color: "text-slate-300",
        order: "order-3 md:order-3",
        elevation: "translate-y-0 md:mt-8"
      },
    ];

  return (
    <section id="prizes" className="py-16 xs:py-12 sm:py-20 md:py-32">
      <div className="container mx-auto px-3 xs:px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline text-xl xs:text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight">
            Des Prix à Gagner
          </h2>
          <p className="mt-2 xs:mt-1.5 sm:mt-3 md:mt-4 text-sm xs:text-xs sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            La compétition sera rude, mais les récompenses en valent la peine.
            Voici ce que les meilleures équipes remporteront.
          </p>
        </div>
        <div className="mt-10 xs:mt-6 sm:mt-12 md:mt-16 grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-3 gap-4 xs:gap-3 sm:gap-6 md:gap-8 max-w-5xl mx-auto items-center">
            {prizesData.map((prize) => (
                <div key={prize.place} className={cn("flex justify-center", prize.order)}>
                    <PrizeCard
                        place={prize.place}
                        amount={prize.amount}
                        color={prize.color}
                        elevation={prize.elevation}
                    />
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default PrizesSection;
