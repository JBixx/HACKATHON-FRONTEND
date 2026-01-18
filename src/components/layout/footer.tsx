import Link from 'next/link';
import { Github, Twitter, Linkedin, Mail, MapPin, Phone, CodeXml, Trophy, Users, Calendar, ArrowRight, Heart, FileText, BookOpen, Facebook, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-card via-card/95 to-card/90 border-t border-border/20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        {/* Main footer content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-12">
          {/* Brand section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-xl">
                <CodeXml className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="font-headline text-xl font-bold">Hackathon</h3>
                <p className="text-sm text-primary font-medium">CFI-CIRAS</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Rejoignez les esprits les plus innovants pour construire l'avenir de la technologie.
              Un week-end d'innovation, de collaboration et de création.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Brazzaville, République du Congo</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <ArrowRight className="w-5 h-5 text-primary" />
              Navigation Rapide
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/#about" className="text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-2 group">
                  <Users className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/#prizes" className="text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-2 group">
                  <Trophy className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Prix & Récompenses
                </Link>
              </li>
              <li>
                <Link href="/results" className="text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-2 group">
                  <Calendar className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Résultats
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-2 group">
                  <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Nous Contacter
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Contact */}
            <div>
            <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              Ressources & Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Règlement du Hackathon
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Guide du Participant
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="text-sm">+242 06 911 46 06</span>
                </div>
              </li>
              </ul>
            </div>

          {/* Newsletter & Social */}
            <div>
            <h4 className="font-semibold text-lg mb-6">Restez Connecté</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Recevez les dernières nouvelles et mises à jour du hackathon.
            </p>

            {/* Newsletter */}
            <div className="mb-6">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Votre email"
                  className="bg-background/50 border-border/30 focus:border-primary/50"
                />
                <Button size="sm" className="shrink-0">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h5 className="font-medium text-sm mb-3">Suivez-nous</h5>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="p-2 bg-background/50 hover:bg-blue-500/10 rounded-lg transition-all duration-300 hover:scale-110 group"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 text-muted-foreground group-hover:text-blue-500 transition-colors" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-background/50 hover:bg-pink-500/10 rounded-lg transition-all duration-300 hover:scale-110 group"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-pink-500 transition-colors" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-background/50 hover:bg-blue-400/10 rounded-lg transition-all duration-300 hover:scale-110 group"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5 text-muted-foreground group-hover:text-blue-400 transition-colors" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-background/50 hover:bg-blue-600/10 rounded-lg transition-all duration-300 hover:scale-110 group"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-blue-600 transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <Separator className="mb-8 bg-border/20" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <span>&copy; {new Date().getFullYear()} CFI-CIRAS.</span>
              <span className="hidden md:inline">Tous droits réservés.</span>
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="hover:text-primary transition-colors">Confidentialité</Link>
              <Link href="#" className="hover:text-primary transition-colors">Conditions</Link>
              <Link href="#" className="hover:text-primary transition-colors">Mentions légales</Link>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
    </footer>
  );
};

export default Footer;
