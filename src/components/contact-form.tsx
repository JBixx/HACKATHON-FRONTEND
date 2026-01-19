import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, User, Send } from "lucide-react";

export default function ContactForm() {
  return (
    <Card className="border-primary/30 border-2 shadow-2xl shadow-primary/15 bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-sm">
        <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Mail className="w-6 h-6 text-primary" />
              Nous contacter
            </CardTitle>
            <CardDescription>Remplissez le formulaire ci-dessous pour nous envoyer un message.</CardDescription>
        </CardHeader>

        {/* Formulaire HTML pur détecté automatiquement par Netlify */}
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          action="/merci"
        >
          {/* Protection anti-spam Netlify */}
          <input type="hidden" name="form-name" value="contact" />
          <p className="hidden">
            <label>
              Ne pas remplir : <input name="bot-field" />
            </label>
          </p>

          <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="prenom" className="text-sm font-medium flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Prénom *
                  </label>
                  <Input
                    id="prenom"
                    name="prenom"
                    type="text"
                    placeholder="Votre prénom"
                    required
                    className="w-full"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="nom" className="text-sm font-medium flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Nom *
                  </label>
                  <Input
                    id="nom"
                    name="nom"
                    type="text"
                    placeholder="Votre nom"
                    required
                    className="w-full"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  Email *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="votre.email@example.com"
                  required
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Votre message..."
                  className="min-h-[120px] w-full"
                  required
                />
              </div>
          </CardContent>

          <div className="p-6 pt-0">
              <Button type="submit" className="w-full group">
                <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                Envoyer le message
              </Button>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                * Champs obligatoires
              </p>
          </div>
        </form>
    </Card>
  );
}
