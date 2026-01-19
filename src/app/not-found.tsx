'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Home, ArrowLeft, Search, CodeXml } from 'lucide-react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import BackgroundParticles from '@/components/background-particles';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-20">
        <section className="relative flex items-center justify-center min-h-screen overflow-hidden pt-16 xs:pt-12 sm:pt-20">
          <BackgroundParticles />
          <div className="relative z-10 text-center px-3 xs:px-3 sm:px-4 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-md border-primary/30 border-2 shadow-2xl shadow-primary/20">
              <CardHeader className="text-center pb-3 xs:pb-2 sm:pb-4">
                <div className="mx-auto w-20 h-20 xs:w-16 xs:h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-primary/10 rounded-full flex items-center justify-center mb-4 xs:mb-3 sm:mb-6">
                  <AlertTriangle className="w-10 h-10 xs:w-8 xs:h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 text-primary" />
                </div>
                <CardTitle className="text-5xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent mb-3 xs:mb-2 sm:mb-4">
                  404
                </CardTitle>
                <h2 className="text-xl xs:text-lg sm:text-2xl md:text-3xl lg:text-4xl font-headline font-bold mb-3 xs:mb-2 sm:mb-4 leading-tight">
                  Page Non Trouvée
                </h2>
                <p className="text-sm xs:text-xs sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto px-2 xs:px-1 sm:px-0">
                  Oups ! Il semble que cette page ait été hackée par un développeur trop créatif.
                  Ou peut-être qu'elle n'existe tout simplement pas...
                </p>
              </CardHeader>

              <CardContent className="space-y-6 xs:space-y-4 sm:space-y-8">
                {/* Code Block Error */}
                <div className="bg-black/50 rounded-lg p-3 xs:p-2 sm:p-4 md:p-6 font-code text-xs xs:text-xs sm:text-sm text-left overflow-x-auto">
                  <div className="text-gray-500 mb-1.5 xs:mb-1 sm:mb-2">// Error 404 - Page Not Found</div>
                  <div className="text-red-400">
                    <span className="text-purple-400">const</span> reality = {"{"}<br/>
                    {"  "}<span className="text-blue-300">status</span>: <span className="text-yellow-300">"confused"</span>,<br/>
                    {"  "}<span className="text-blue-300">message</span>: <span className="text-yellow-300">"This page doesn't exist"</span>,<br/>
                    {"  "}<span className="text-blue-300">solution</span>: <span className="text-yellow-300">"Go back home"</span><br/>
                    {"}"};<br/>
                    <br/>
                    <span className="text-purple-400">console</span>.<span className="text-blue-300">log</span>(<span className="text-green-300">reality</span>);
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 xs:gap-2 sm:gap-4 justify-center items-center">
                  <div className="flex flex-col xs:flex-row gap-3 xs:gap-2 sm:gap-4 w-full xs:w-auto">
                    <Button asChild size="lg" className="group flex-1 xs:flex-none">
                      <Link href="/" className="flex items-center justify-center gap-1.5 xs:gap-2">
                        <Home className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                        <span className="text-sm xs:text-base">Retour à l'accueil</span>
                      </Link>
                    </Button>

                    <Button asChild variant="outline" size="lg" className="group flex-1 xs:flex-none">
                      <Link href="/results" className="flex items-center justify-center gap-1.5 xs:gap-2">
                        <Search className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                        <span className="text-sm xs:text-base">Voir les résultats</span>
                      </Link>
                    </Button>
                  </div>

                  <Button
                    variant="ghost"
                    size="lg"
                    onClick={() => window.history.back()}
                    className="group w-full xs:w-auto"
                  >
                    <ArrowLeft className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform mr-1.5 xs:mr-2" />
                    <span className="text-sm xs:text-base">Page précédente</span>
                  </Button>
                </div>

                {/* Fun Message */}
                <div className="text-center pt-3 xs:pt-2 sm:pt-4 border-t border-border/20">
                  <div className="flex items-center justify-center gap-1.5 xs:gap-1 sm:gap-2 text-xs xs:text-xs sm:text-sm md:text-base text-muted-foreground mb-1.5 xs:mb-1 sm:mb-2">
                    <CodeXml className="w-3 h-3 xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-primary" />
                    <span>Construit avec ❤️ pour les développeurs</span>
                  </div>
                  <p className="text-xs xs:text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Si vous pensez que c'est une erreur, contactez-nous !
                  </p>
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
