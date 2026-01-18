# Déploiement Netlify

## Configuration requise

Ce projet utilise Next.js en mode export statique.

### Commande de build
```bash
npm run build
```

### Dossier de publication
```
out/
```

### Configuration Netlify
Le fichier `netlify.toml` est configuré pour :
- Builder avec `npm run build`
- Publier le dossier `out/`
- Utiliser Node.js 18

## Dépannage

Si vous rencontrez "Accès refusé" :
1. Vérifiez que le dossier `out/` est généré après le build
2. Assurez-vous que `netlify.toml` est à la racine du repository
3. Vérifiez que le build se fait avec Node.js 18

## Structure après build
```
out/
├── index.html          # Page d'accueil
├── results/
│   └── index.html      # Page résultats
├── _next/
│   └── static/...      # Assets JavaScript/CSS
├── _headers            # Headers de sécurité
└── .nojekyll          # Désactive Jekyll pour GitHub Pages
```
