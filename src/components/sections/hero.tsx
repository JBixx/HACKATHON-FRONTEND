'use client';

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Countdown from "@/components/countdown";
import BackgroundParticles from "@/components/background-particles";
import { useEvent } from "@/context/event-context";
import { useEffect, useState } from "react";
import { UserPlus, Mail } from "lucide-react";

const HeroSection = () => {
  const { eventSettings, hackathon } = useEvent();
  const [year, setYear] = useState(new Date().getFullYear());
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && hackathon?.dateDebut) {
        setYear(new Date(hackathon.dateDebut).getFullYear());
    }
  }, [isClient, hackathon?.dateDebut]);

  return (
    <section id="hero" className="relative flex items-center justify-center min-h-screen overflow-hidden pt-20">
      <BackgroundParticles />
      <div className="relative z-10 text-center px-4">
        <h1 className="font-headline text-4xl xs:text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 animate-fade-in-up">
          <span className="text-primary">&lt;/</span>HACKATHON
          <span className="text-primary">&gt;</span> <span className="text-accent">{isClient ? year : '...'}</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-base xs:text-sm sm:text-lg md:text-xl text-muted-foreground animate-fade-in-up animation-delay-300 leading-relaxed">
          Rejoignez les esprits les plus innovants pour construire l'avenir de la technologie.
          <br className="hidden xs:block" /> Un week-end. Des possibilités infinies.
        </p>
        <div className="mt-12 xs:mt-8 sm:mt-16 flex flex-col xs:flex-row justify-center gap-3 xs:gap-4 animate-fade-in-up animation-delay-600">
          <Button size="lg" asChild className="transition-transform duration-300 hover:scale-105 group w-full xs:w-auto">
            <Link href="https://docs.google.com/forms/d/e/1FAIpQLSeZ_ejfewgF0Z3iUpYEIJllyRS7XqNM51WUvnfycIJSXtPjAA/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
              <UserPlus className="w-4 h-4 xs:w-5 xs:h-5 group-hover:animate-bounce" />
              <span className="text-sm xs:text-base">S'inscrire</span>
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="transition-transform duration-300 hover:scale-105 group w-full xs:w-auto">
            <Link href="#contact" className="flex items-center justify-center gap-2">
              <Mail className="w-4 h-4 xs:w-5 xs:h-5 group-hover:animate-bounce" />
              <span className="text-sm xs:text-base">Nous contacter</span>
            </Link>
          </Button>
        </div>
        <div className="mt-16 animate-fade-in-up animation-delay-900">
          <Countdown />
        </div>
      </div>
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-gray-400 rounded-full animate-scroll-down"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
