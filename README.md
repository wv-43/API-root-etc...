# Classement

Petite API qui garde les scores de jeux. Projet d'entraînement au back end et au merge Git.

## Lancer

```powershell
npm install
```

```powershell
npm run dev
```

Puis ouvrir http://127.0.0.1:3000. `Ctrl+C` arrête le serveur.

## Étapes

Une branche par étape, fusionnée dans `main` quand elle marche.

- [ ] 1. `GET /scores` renvoie une liste écrite en dur (`etape-1-liste`)
- [ ] 2. `POST /scores` ajoute un score et refuse les mauvaises données
- [ ] 3. Les scores survivent au redémarrage (SQLite, `node:sqlite`)
- [ ] 4. Séparer les routes, la logique et la base
- [ ] 5. Comptes et connexion
- [ ] 6. Tests automatiques (`node:test`)

## Étape 1

Dans `src/server.js`, ajouter une route `GET /scores` qui renvoie en JSON au moins trois scores.
Chaque score a un `joueur`, un `jeu` et un `temps` en secondes.

C'est réussi quand http://127.0.0.1:3000/scores affiche la liste.

## Finir une étape

Avec le nom de la branche de l'étape :

```powershell
git add .
```

```powershell
git commit -m "GET /scores"
```

```powershell
git switch main
```

```powershell
git merge etape-1-liste
```

## En cas de conflit

1. `git status` liste les fichiers en conflit.
2. Dans chacun, garder le bon code et enlever les lignes `<<<<<<<`, `=======` et `>>>>>>>`.
3. Vérifier que l'API marche encore.
4. `git add` sur les fichiers réglés, puis `git commit`.

`git merge --abort` annule la fusion en cours.
