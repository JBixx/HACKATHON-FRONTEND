'use client';

import React from 'react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import BackgroundParticles from '@/components/background-particles';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award } from 'lucide-react';

export default function ResultsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-20">
        <section className="relative flex items-center justify-center min-h-screen overflow-hidden pt-20">
          <BackgroundParticles />
          <div className="relative z-10 text-center px-4">
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400">
              Résultats du Hackathon
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
              Les résultats seront bientôt annoncés. Revenez plus tard !
            </p>
          </div>
        </section>

        <section className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pb-32 -mt-16">
          <div className="text-center text-muted-foreground py-16">
            <Card className="max-w-2xl mx-auto bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-md border-primary/30 border-2 shadow-2xl shadow-primary/20">
              <CardHeader>
                <Award className="w-16 h-16 mx-auto text-primary mb-4" />
                <CardTitle>Résultats à venir</CardTitle>
                <CardDescription>
                  Les résultats du hackathon seront publiés prochainement. Restez connectés !
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}