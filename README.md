# 🚀 Hackathon CFI-CIRAS 2026

Site web officiel du Hackathon organisé par CFI-CIRAS.

## 📋 Déploiement sur Netlify

### ⚡ Méthode recommandée : Déploiement automatique via Git

1. **Connectez votre repository GitHub à Netlify**
2. **Configuration automatique détectée :**
   - Build command : `npm run build`
   - Publish directory : `out/`
   - Node version : 18

3. **Push sur main** → Déploiement automatique 🎉

### 🔧 Méthode alternative : Upload manuel (drag & drop)

Si vous préférez uploader manuellement :

#### Préparation locale :
```bash
# 1. Installer les dépendances
npm install

# 2. Builder le projet
npm run build

# 3. Vérifier que le dossier out/ existe
ls -la out/
```

#### Déploiement sur Netlify :
1. Allez sur [netlify.com](https://netlify.com)
2. **Sites** → **Deploy manually**
3. **Glissez-déposez** le dossier `out/` complet
4. Netlify détecte automatiquement la configuration

## 📁 Structure après build

```
out/
├── index.html          # Page d'accueil
├── results/
│   └── index.html      # Page résultats
├── _next/
│   └── static/...      # Assets JavaScript/CSS
└── .nojekyll          # Fichier technique
```

## ⚙️ Configuration technique

### Next.js (App Router)
- **Mode** : Static Export (`output: 'export'`)
- **Router** : App Router (pages dans `src/app/`)
- **Images** : Optimisation désactivée pour export statique

### Netlify
- **SSR** : Non (export statique uniquement)
- **Functions** : Non utilisées
- **Forms** : Gestion côté client uniquement

## 🛠️ Développement local

```bash
# Installation
npm install

# Développement
npm run dev

# Build de production
npm run build

# Vérification du build
ls -la out/
```

## 🔧 Dépannage

### Erreur "Accès refusé"
- ✅ Vérifiez que `out/index.html` existe après le build
- ✅ Assurez-vous d'uploader le dossier `out/` complet
- ✅ Ne uploadez pas le dossier racine du projet

### Build échoue
```bash
# Nettoyer et rebuild
rm -rf .next out node_modules
npm install
npm run build
```

### Pages non trouvées
- Le routing est géré par les fichiers HTML statiques
- Vérifiez les liens relatifs dans votre code

## 📊 Fonctionnalités

- ✅ **Site responsive** (mobile, tablette, desktop)
- ✅ **Formulaire de contact** (validation côté client)
- ✅ **Animations fluides** (CSS + JavaScript)
- ✅ **Performance optimisée** (assets minifiés)
- ✅ **SEO friendly** (métadonnées complètes)
- ✅ **Accessibilité** (contraste, navigation clavier)

## 🎯 Points importants

- **Pas de serveur backend** requis
- **Formulaires** : Validation côté client uniquement
- **Routing** : Gestion automatique par Next.js
- **Images** : Optimisation désactivée pour compatibilité

---

**Prêt pour le déploiement !** 🚀

Connectez votre repo GitHub à Netlify pour un déploiement automatique à chaque push.
