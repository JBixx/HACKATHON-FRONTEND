'use client';

import { Trophy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useEvent } from "@/context/event-context";

const PrizeCard = ({ place, amount, color, elevation }: {place: string, amount: string, color: string, elevation: string}) => (
  <Card className={cn(
    "prize-card relative bg-gradient-to-br from-card/60 to-card/80 backdrop-blur-sm border border-primary/10 text-center transition-all duration-500 ease-out shadow-xl hover:shadow-2xl w-full min-h-[180px] xs:min-h-[160px] sm:min-h-[200px] md:min-h-[220px] lg:min-h-[240px] p-6 xs:p-4 sm:p-6 md:p-8",
    "hover:bg-gradient-to-br hover:from-card/70 hover:to-card/90 hover:border-primary/20 hover:-translate-y-2",
    "before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/5 before:to-accent/5 before:rounded-lg before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500",
    elevation,
    "group cursor-pointer"
    )}>
    {/* Glow effect */}
    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />

    <CardHeader className="pb-4 xs:pb-3 sm:pb-4 md:pb-6 relative z-10">
      <div className="mx-auto bg-gradient-to-br from-card to-card/80 p-3 xs:p-2 sm:p-3 md:p-4 rounded-2xl border border-primary/15 shadow-lg w-20 h-20 xs:w-16 xs:h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <Trophy className={cn("trophy-icon w-10 h-10 xs:w-8 xs:h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 drop-shadow-sm", color)} strokeWidth={1.5} />
      </div>
    </CardHeader>
    <CardContent className="pt-2 xs:pt-1 sm:pt-2 md:pt-3 relative z-10">
      <CardTitle className={cn("font-headline text-lg xs:text-base sm:text-xl md:text-2xl leading-tight font-semibold", color)}>{place}</CardTitle>
      <p className="prize-amount text-xl xs:text-lg sm:text-2xl md:text-3xl font-bold mt-2 xs:mt-1.5 sm:mt-2 md:mt-3 text-foreground leading-tight tracking-wide">{amount}</p>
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
        <div className="mt-8 xs:mt-6 sm:mt-10 md:mt-12 grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-3 gap-8 xs:gap-6 sm:gap-8 md:gap-12 lg:gap-16 max-w-6xl mx-auto items-center px-4 xs:px-2 sm:px-4">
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
