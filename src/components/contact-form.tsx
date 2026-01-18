"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useState } from "react";

const formSchema = z.object({
  nom: z.string().min(2, {
    message: "Le nom doit comporter au moins 2 caractères.",
  }),
  prenom: z.string().min(2, {
    message: "Le prénom doit comporter au moins 2 caractères.",
  }),
  email: z.string().email({
    message: "Veuillez saisir une adresse e-mail valide.",
  }),
  motifContact: z.string({
    required_error: "Veuillez sélectionner un motif de contact.",
  }),
  message: z.string().min(10, {
    message: "Le message doit comporter au moins 10 caractères.",
  }),
});


export default function ContactForm() {
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            nom: "",
            prenom: "",
            email: "",
            motifContact: undefined,
            message: "",
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true);

        // Simulation d'un envoi pour l'export statique
        await new Promise(resolve => setTimeout(resolve, 1000));

        try {
          // En mode statique, on simule l'envoi réussi
          console.log("Message de contact reçu :", values);

          toast({
            title: "Message envoyé avec succès ! 📧",
            description: "Nous avons bien reçu votre message. Nous vous répondrons dans les plus brefs délais.",
          });
          form.reset({ nom: "", prenom: "", email: "", motifContact: undefined, message: "" });
        } catch (error: any) {
          toast({
            variant: "destructive",
            title: "Erreur",
            description: "Une erreur s'est produite lors de l'envoi du message.",
          });
        } finally {
          setIsLoading(false);
        }
    }

  return (
    <Card className="border-primary/50 border-2 shadow-xl shadow-primary/10">
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Nous contacter</CardTitle>
            <CardDescription>Remplissez le formulaire ci-dessous pour nous envoyer un message.</CardDescription>
        </CardHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                {/* Formulaire simplifié pour export statique */}

                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                          control={form.control}
                          name="prenom"
                          render={({ field }) => (
                              <FormItem>
                              <FormLabel>Prénom</FormLabel>
                              <FormControl>
                                  <Input placeholder="Prénom" name="prenom" {...field} />
                              </FormControl>
                              <FormMessage />
                              </FormItem>
                          )}
                      />
                      <FormField
                          control={form.control}
                          name="nom"
                          render={({ field }) => (
                              <FormItem>
                              <FormLabel>Nom</FormLabel>
                              <FormControl>
                                  <Input placeholder="Nom" name="nom" {...field} />
                              </FormControl>
                              <FormMessage />
                              </FormItem>
                          )}
                      />
                    </div>
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input type="email" placeholder="prenom.nom@example.com" name="email" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="motifContact"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Motif de contact</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Sélectionnez un motif" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    <SelectItem value="partenariat">Partenariat</SelectItem>
                                    <SelectItem value="sponsoring">Sponsoring</SelectItem>
                                    <SelectItem value="information">Demande d'information</SelectItem>
                                    <SelectItem value="support">Support technique</SelectItem>
                                    <SelectItem value="autre">Autre</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Votre message..."
                                    className="min-h-[120px]"
                                    name="message"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isLoading ? "Envoi en cours..." : "Envoyer le message"}
                    </Button>
                </CardFooter>
            </form>
        </Form>
    </Card>
  );
}
