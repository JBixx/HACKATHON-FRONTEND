# 🚀 Déploiement Netlify - Guide Ultra-Simple

## ⚡ Déploiement en 3 étapes

### 1. Préparation (Automatique)
- Clonez ce repository
- Netlify détecte automatiquement `netlify.toml`

### 2. Configuration Netlify (Automatique)
```toml
[build]
  publish = "out"
  command = "node deploy.js"

[build.environment]
  NODE_VERSION = "18"
```

### 3. Build & Déploiement (Automatique)
Netlify exécute automatiquement :
1. `node deploy.js` (nettoie, installe, build)
2. Publie le dossier `out/`
3. Site en ligne ! 🎉

## 📋 Vérifications avant déploiement

### ✅ Fichiers requis à la racine :
- `netlify.toml` ✅
- `deploy.js` ✅
- `package.json` ✅
- `next.config.ts` ✅

### ✅ Structure après build :
```
out/
├── index.html
├── results/index.html
├── _next/static/
└── .nojekyll
```

## 🔧 Dépannage

### Si build échoue :
1. Vérifiez les logs Netlify
2. Le script `deploy.js` fait tout automatiquement
3. Node.js 18 est requis

### Si accès refusé :
- Le script nettoie automatiquement les anciens builds
- Permissions gérées automatiquement

## 🎯 Résultat final

Après déploiement réussi :
- ✅ Site accessible sur `votre-domaine.netlify.app`
- ✅ Toutes les pages fonctionnelles
- ✅ Formulaire de contact opérationnel
- ✅ Performance optimisée

**C'est tout !** Netlify gère tout automatiquement. 🚀
