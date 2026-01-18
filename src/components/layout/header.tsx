"use client";

import Link from "next/link";
import { CodeXml, Menu, X, Sparkles, Zap, Trophy, Users, Calendar, ChevronDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useEvent } from "@/context/event-context";
import { useRouter } from "next/navigation";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const { eventSettings } = useEvent();
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Optimisations de performance avancées pour une navigation ultra-rapide
  useEffect(() => {
    if (isClient) {
      // Préchargement immédiat et agressif des pages
      const preloadPages = () => {
        router.prefetch('/');
        router.prefetch('/results');
      };

      // Précharger immédiatement sans délai
      preloadPages();

      // Préchargement des ressources critiques
      const preloadCritical = () => {
        // Précharger les polices critiques
        const fontLink = document.createElement('link');
        fontLink.rel = 'preload';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Orbitron:wght@400;700&family=Fira+Code&display=swap';
        fontLink.as = 'style';
        fontLink.onload = () => {
          fontLink.rel = 'stylesheet';
        };
        document.head.appendChild(fontLink);

        // Précharger les images et ressources importantes
        const criticalResources = [
          '/favicon.ico'
        ];

        criticalResources.forEach(src => {
          const link = document.createElement('link');
          link.rel = 'preload';
          link.href = src;
          link.as = 'image';
          document.head.appendChild(link);
        });

        // Optimiser les images avec lazy loading intelligent
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => {
          const src = img.getAttribute('data-src');
          if (src) {
            const image = new Image();
            image.onload = () => {
              img.setAttribute('src', src);
              img.classList.remove('blur-sm');
            };
            image.src = src;
          }
        });
      };

      // Délai minimal pour éviter de bloquer le rendu initial
      setTimeout(preloadCritical, 50);

      // Optimiser les interactions utilisateur avec préchargement intelligent
      const optimizeInteractions = () => {
        // Précharger les pages au hover des liens avec un délai minimal
        const navLinks = document.querySelectorAll('nav a[href^="/"], a[href^="/"]');
        navLinks.forEach(link => {
          let hoverTimeout: NodeJS.Timeout;

          link.addEventListener('mouseenter', () => {
            clearTimeout(hoverTimeout);
            hoverTimeout = setTimeout(() => {
              const href = link.getAttribute('href');
              if (href && !href.includes('#') && href !== window.location.pathname) {
                router.prefetch(href);
              }
            }, 50); // Délai très court pour éviter les préchargements inutiles
          });

          link.addEventListener('mouseleave', () => {
            clearTimeout(hoverTimeout);
          });
        });

        // Préchargement des pages au scroll (pour les sections longues)
        let scrollTimeout: NodeJS.Timeout;
        const handleScroll = () => {
          clearTimeout(scrollTimeout);
          scrollTimeout = setTimeout(() => {
            const scrollPosition = window.scrollY + window.innerHeight;
            const documentHeight = document.body.scrollHeight;

            // Si on approche de la fin de la page, précharger les autres pages
            if (scrollPosition > documentHeight * 0.7) {
              const currentPath = window.location.pathname;
              if (currentPath === '/') {
                router.prefetch('/results');
              } else if (currentPath === '/results') {
                router.prefetch('/');
              }
            }
          }, 100);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
          window.removeEventListener('scroll', handleScroll);
        };
      };

      setTimeout(optimizeInteractions, 200);
    }
  }, [isClient, router]);

  const getNavLinks = () => {
    const isResultsPage = typeof window !== 'undefined' && window.location.pathname === '/results';
    return [
      {
        href: isResultsPage ? "/#about" : "/#about",
        label: "À Propos",
        icon: Users,
        description: "Découvrez l'événement"
      },
      {
        href: isResultsPage ? "/#prizes" : "/#prizes",
        label: "Prix",
        icon: Trophy,
        description: "Récompenses exceptionnelles"
      },
      {
        href: "/results",
        label: "Résultats",
        icon: Calendar,
        description: "Voir les gagnants",
      },
    ];
  };

  // Fonction de navigation optimisée
  const handleNavigation = async (href: string, isAnchor: boolean = false) => {
    setIsNavigating(true);

    try {
      if (isAnchor) {
        const targetId = href.replace('/#', '');
        const currentPath = window.location.pathname;

        if (currentPath !== '/') {
          // Navigation vers la page principale avec ancre
          await router.push('/');
          // Attendre que la page se charge
          setTimeout(() => {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
              targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }
            setIsNavigating(false);
          }, 100);
        } else {
          // Déjà sur la page principale, scroller vers l'ancre
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
          setIsNavigating(false);
        }
      } else {
        // Navigation vers une page différente
        await router.push(href);
        setIsNavigating(false);
      }
    } catch (error) {
      console.error('Navigation error:', error);
      setIsNavigating(false);
    }
  };

  const navLinks = getNavLinks();

  // Indicateur de navigation
  if (isNavigating) {
    return (
      <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm flex items-center justify-center">
        <div className="flex items-center gap-3 bg-card p-6 rounded-xl shadow-xl border">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
          <span className="text-sm font-medium">Navigation en cours...</span>
        </div>
      </div>
    );
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/20 shadow-lg shadow-primary/5 transition-all duration-300">
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Enhanced Logo */}
          <Link href="/" className="group flex items-center gap-3 text-2xl font-bold font-headline transition-all duration-300 hover:scale-105">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-lg group-hover:blur-xl transition-all duration-300" />
              <div className="relative p-2 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-primary/20 group-hover:border-primary/40 transition-colors duration-300">
                <CodeXml className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg leading-tight">{isClient ? eventSettings.eventName.split(' ')[0] : 'CFI-CIRAS'}</span>
              <span className="text-xs text-primary font-medium opacity-80">CFI CIRAS 2026</span>
            </div>
          </Link>

          {/* Enhanced Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navLinks.map((link, index) => {
              const Icon = link.icon;
              const isActive = typeof window !== 'undefined' &&
                (link.href === '/results' ? window.location.pathname === '/results' :
                 link.href.includes('#about') && window.location.hash === '#about');

              return (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 ${
                      isActive
                        ? 'bg-primary/10 text-primary border border-primary/20 shadow-lg shadow-primary/10'
                        : 'text-foreground/80 hover:text-primary hover:bg-primary/5 border border-transparent hover:border-primary/20'
                    }`}
                    onClick={(e) => {
                      if (link.href.startsWith('/#')) {
                        e.preventDefault();
                        const targetId = link.href.replace('/#', '');
                        const currentPath = window.location.pathname;

                        if (currentPath !== '/') {
                          // Si on n'est pas sur la page principale, rediriger vers la page principale avec l'ancre
                          window.location.href = link.href;
                        } else {
                          // Si on est sur la page principale, scroller vers l'ancre
                          const targetElement = document.getElementById(targetId);
                          if (targetElement) {
                            targetElement.scrollIntoView({
                              behavior: 'smooth',
                              block: 'start'
                            });
                          }
                        }
                      }
                    }}
                  >
                    <Icon className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${
                      isActive ? 'text-primary' : ''
                    }`} />
                    <span>{link.label}</span>
                    {link.badge && (
                      <Badge variant="secondary" className="text-xs px-1.5 py-0.5 bg-accent/20 text-accent">
                        {link.badge}
                      </Badge>
                      )}
                    </Link>

                  {/* Tooltip */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-popover border border-border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
                    <div className="text-xs text-muted-foreground">{link.description}</div>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-2 h-2 bg-popover border-l border-t border-border" />
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Enhanced CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="hidden xl:inline">Prêt à innover ?</span>
            </div>
            <Button asChild className="group relative overflow-hidden">
              <Link href="/#contact" className="flex items-center gap-2">
                <Zap className="w-4 h-4 group-hover:animate-bounce" />
                <span>Nous contacter</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </Button>
          </div>
          {/* Enhanced Mobile Menu */}
          <div className="lg:hidden">
           {isClient && (
             <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative group">
                  <div className="absolute inset-0 bg-primary/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Menu className="h-6 w-6 relative z-10" />
                  <span className="sr-only">Ouvrir le menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full bg-gradient-to-br from-background to-background/95">
                <div className="flex flex-col h-full">
                  {/* Enhanced Header */}
                  <div className="flex justify-between items-center border-b border-border/20 pb-6 mb-8">
                    <Link href="/" className="flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
                      <div className="p-2 bg-primary/10 rounded-xl">
                        <CodeXml className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <span className="text-xl font-bold font-headline">{eventSettings.eventName.split(' ')[0]}</span>
                        <p className="text-xs text-primary font-medium">CFI CIRAS 2026</p>
                      </div>
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)} className="hover:bg-destructive/10 hover:text-destructive">
                      <X className="h-6 w-6" />
                      <span className="sr-only">Fermer le menu</span>
                    </Button>
                  </div>

                  {/* Enhanced Navigation */}
                  <nav className="flex flex-col space-y-2">
                    {navLinks.map((link, index) => {
                      const Icon = link.icon;
                      const isActive = typeof window !== 'undefined' &&
                        (link.href === '/results' ? window.location.pathname === '/results' :
                         link.href.includes('#about') && window.location.hash === '#about');

                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:scale-105 ${
                            isActive
                              ? 'bg-primary/10 border border-primary/20 text-primary shadow-lg shadow-primary/10'
                              : 'hover:bg-primary/5 border border-transparent hover:border-primary/20'
                          }`}
                          onClick={(e) => {
                            setIsMenuOpen(false);
                            if (link.href.startsWith('/#')) {
                              e.preventDefault();
                              const targetId = link.href.replace('/#', '');
                              const currentPath = window.location.pathname;

                              if (currentPath !== '/') {
                                // Si on n'est pas sur la page principale, rediriger vers la page principale avec l'ancre
                                window.location.href = link.href;
                              } else {
                                // Si on est sur la page principale, scroller vers l'ancre
                                setTimeout(() => {
                                  const targetElement = document.getElementById(targetId);
                                  if (targetElement) {
                                    targetElement.scrollIntoView({
                                      behavior: 'smooth',
                                      block: 'start'
                                    });
                                  }
                                }, 300); // Délai pour fermer le menu
                              }
                            }
                          }}
                        >
                          <div className={`p-2 rounded-lg transition-colors duration-300 ${
                            isActive ? 'bg-primary/20' : 'bg-muted/50 group-hover:bg-primary/10'
                          }`}>
                            <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{link.label}</span>
                              {link.badge && (
                                <Badge variant="secondary" className="text-xs px-2 py-0.5">
                                  {link.badge}
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">{link.description}</p>
                          </div>
                          <ChevronDown className="w-4 h-4 text-muted-foreground rotate-[-90deg]" />
                        </Link>
                      );
                    })}
                  </nav>

                  {/* Enhanced CTA Section */}
                  <div className="mt-auto pt-8 border-t border-border/20">
                    <div className="text-center mb-4">
                      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
                        <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                        <span>Prêt à innover ?   </span>
                      </div>
                    </div>
                    <Button asChild className="w-full group" size="lg">
                      <Link href="/#contact" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-center gap-2">
                        <Zap className="w-5 h-5 group-hover:animate-bounce" />
                        <span>Nous contacter</span>
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
           )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
