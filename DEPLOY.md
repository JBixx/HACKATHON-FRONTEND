# 📦 Déploiement Manuel sur Netlify

## 🎯 Pour les utilisateurs qui veulent uploader manuellement

### Étape 1 : Préparer le build local

```bash
# Dans votre terminal local
npm install
npm run build

# Vérifier que le build a réussi
ls -la out/
```

Vous devriez voir :
```
out/
├── index.html
├── results/index.html
├── _next/static/
└── .nojekyll
```

### Étape 2 : Uploader sur Netlify

1. **Allez sur [netlify.com](https://netlify.com)**
2. **Connectez-vous** à votre compte
3. **Cliquez sur "Sites"**
4. **Cliquez sur "Deploy manually"**
5. **Glissez-déposez le dossier `out/` complet**
6. **Attendez** que Netlify traite les fichiers

### Étape 3 : Configuration (automatique)

Netlify détecte automatiquement :
- ✅ **Type de site** : HTML statique
- ✅ **Index** : `index.html`
- ✅ **404** : `404.html`

### ✅ Résultat attendu

- **URL du site** : `https://random-name.netlify.app`
- **Page d'accueil** : Fonctionnelle
- **Navigation** : Toutes les pages accessibles
- **Formulaires** : Validation côté client

## 🚨 Dépannage

### "Accès refusé" ou "Build failed"
- ❌ **Ne uploadez pas** le dossier racine du projet
- ✅ **Uploadez uniquement** le dossier `out/`
- ✅ **Vérifiez** que `out/index.html` existe

### Pages blanches
- Vérifiez que tous les fichiers du dossier `out/` ont été uploadés
- Le dossier `_next/static/` est crucial

### Liens cassés
- Les liens sont relatifs et devraient fonctionner
- Vérifiez la console du navigateur pour les erreurs

---

**Astuce** : Pour éviter les uploads manuels, connectez votre repo GitHub à Netlify pour un déploiement automatique ! 🎉
