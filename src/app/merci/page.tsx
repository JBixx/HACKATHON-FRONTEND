'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ArrowLeft, Home } from 'lucide-react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import BackgroundParticles from '@/components/background-particles';

export default function MerciPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-20">
        <section className="relative flex items-center justify-center min-h-screen overflow-hidden pt-20">
          <BackgroundParticles />
          <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
            <Card className="bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-md border-primary/30 border-2 shadow-2xl shadow-primary/20">
              <CardHeader className="text-center">
                <div className="mx-auto w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <CardTitle className="text-4xl font-headline text-green-500 mb-4">
                  Merci !
                </CardTitle>
                <p className="text-lg text-muted-foreground mb-6">
                  Votre message a été envoyé avec succès.
                </p>
                <div className="w-full bg-green-500/10 rounded-lg p-4 mb-6">
                  <p className="text-sm text-green-700 dark:text-green-300">
                    Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild className="group">
                    <Link href="/" className="flex items-center gap-2">
                      <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      Retour à l'accueil
                    </Link>
                  </Button>

                  <Button variant="outline" asChild>
                    <Link href="/results" className="flex items-center gap-2">
                      <ArrowLeft className="w-4 h-4" />
                      Voir les résultats
                    </Link>
                  </Button>
                </div>

                <div className="mt-8 pt-6 border-t border-border/20">
                  <div className="text-center space-y-2">
                    <h3 className="font-semibold text-sm">Restez connecté avec nous</h3>
                    <p className="text-xs text-muted-foreground">
                      Suivez l'actualité du Hackathon CFI-CIRAS sur nos réseaux sociaux
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
