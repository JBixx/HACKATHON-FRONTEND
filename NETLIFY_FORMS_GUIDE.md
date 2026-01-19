# Guide d'Implémentation des Formulaires Netlify

## Vue d'ensemble

Netlify Forms permet de gérer les soumissions de formulaires sans code serveur ni JavaScript. Il suffit d'ajouter un formulaire HTML avec l'attribut `data-netlify="true"` et Netlify détecte automatiquement les formulaires au moment du déploiement.

## Implémentation Actuelle

Votre projet utilise déjà correctement Netlify Forms dans `contact-form.tsx` :

```tsx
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

  {/* Vos champs de formulaire ici */}

  <button type="submit">Envoyer</button>
</form>
```

## Attributs Obligatoires

### 1. `data-netlify="true"`
Active la détection automatique du formulaire par Netlify.

### 2. `name="nom-du-formulaire"`
Identifiant unique du formulaire (visible dans le dashboard Netlify).

### 3. `method="POST"`
Méthode HTTP requise pour les soumissions.

### 4. `action="/page-de-redirection"`
Page vers laquelle rediriger après soumission réussie.

## Protection Anti-Spam

### Honeypot (Recommandé)
```html
<input type="hidden" name="form-name" value="nom-du-formulaire" />
<p className="hidden">
  <label>
    Ne pas remplir : <input name="bot-field" />
  </label>
</p>
```

Ajoutez `data-netlify-honeypot="bot-field"` au formulaire.

### reCAPTCHA (Optionnel)
Pour une protection supplémentaire, ajoutez :
```html
<div data-netlify-recaptcha="true"></div>
```

## Exemple Complet de Formulaire d'Inscription

Voici comment migrer votre `registration-form.tsx` vers Netlify Forms :

```tsx
export default function RegistrationForm() {
  return (
    <Card className="border-primary/50 border-2 shadow-xl shadow-primary/10">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">S'inscrire à l'événement</CardTitle>
        <CardDescription>Inscrivez-vous pour participer au hackathon.</CardDescription>
      </CardHeader>

      {/* Formulaire Netlify Forms */}
      <form
        name="registration"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        action="/merci"
      >
        {/* Protection anti-spam */}
        <input type="hidden" name="form-name" value="registration" />
        <p className="hidden">
          <label>
            Ne pas remplir : <input name="bot-field" />
          </label>
        </p>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="prenom" className="text-sm font-medium">
                Prénom *
              </label>
              <Input
                id="prenom"
                name="prenom"
                type="text"
                placeholder="Votre prénom"
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="nom" className="text-sm font-medium">
                Nom *
              </label>
              <Input
                id="nom"
                name="nom"
                type="text"
                placeholder="Votre nom"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email *
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="votre.email@example.com"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="equipe" className="text-sm font-medium">
              Nom de l'équipe
            </label>
            <Input
              id="equipe"
              name="equipe"
              type="text"
              placeholder="Nom de votre équipe"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="categorie" className="text-sm font-medium">
              Catégorie *
            </label>
            <Select name="categorie" required>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez une catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="etudiant">Étudiant</SelectItem>
                <SelectItem value="professionnel">Professionnel</SelectItem>
                <SelectItem value="mixte">Équipe mixte</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">
              Présentation du projet (optionnel)
            </label>
            <Textarea
              id="message"
              name="message"
              placeholder="Décrivez brièvement votre projet..."
              className="min-h-[100px]"
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button type="submit" className="w-full">
            <Send className="w-4 h-4 mr-2" />
            S'inscrire
          </Button>
          <p className="text-xs text-muted-foreground mt-2 text-center w-full">
            * Champs obligatoires
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
```

## Gestion des Soumissions

### Dans Netlify Dashboard
1. Allez dans votre dashboard Netlify
2. Onglet "Forms"
3. Vous verrez tous vos formulaires actifs
4. Cliquez sur un formulaire pour voir les soumissions

### Notifications par Email
Configurez les notifications dans `netlify.toml` :

```toml
[build]
  publish = "out"
  command = "npm run build"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200

# Configuration des formulaires
[forms]
  # Notifications pour le formulaire de contact
  [[forms.contact]]
    name = "contact"
    enabled = true
    # Email de notification (optionnel - configurable dans le dashboard)

  # Notifications pour le formulaire d'inscription
  [[forms.registration]]
    name = "registration"
    enabled = true
```

## Avantages de Netlify Forms

1. **Zero configuration** : Pas besoin de serveur
2. **Protection anti-spam** intégrée (honeypot + reCAPTCHA)
3. **Dashboard intégré** pour gérer les soumissions
4. **Notifications automatiques** par email
5. **Redirections** automatiques après soumission
6. **Statistiques** des formulaires

## Migration depuis React Hook Form

Si vous souhaitez migrer `registration-form.tsx` :

1. Remplacez React Hook Form par un formulaire HTML pur
2. Ajoutez les attributs Netlify requis
3. Gardez la validation HTML5 native (`required`, `type="email"`, etc.)
4. Utilisez CSS pour le styling (déjà en place avec vos composants UI)

## Page de Confirmation

Créez une page `/merci` pour confirmer la soumission :

```tsx
// app/merci/page.tsx
export default function MerciPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="max-w-md mx-4">
        <CardHeader className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <CardTitle>Message envoyé !</CardTitle>
          <CardDescription>
            Merci pour votre message. Nous vous répondrons dans les plus brefs délais.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
```

## Bonnes Pratiques

1. **Noms de formulaire uniques** : Chaque formulaire doit avoir un `name` unique
2. **Champs requis** : Utilisez `required` pour la validation côté client
3. **Labels appropriés** : Tous les champs doivent avoir des labels
4. **Accessibilité** : Respectez les standards d'accessibilité
5. **Protection anti-spam** : Utilisez toujours le honeypot
6. **Redirections** : Configurez des pages de succès appropriées

Votre implémentation actuelle du formulaire de contact suit déjà toutes ces bonnes pratiques ! 🎉
