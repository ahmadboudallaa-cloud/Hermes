# Productivity Dashboard (React)

Application web simple pour gerer des taches quotidiennes avec filtres et sauvegarde automatique via localStorage.

## Fonctionnalites
- Ajouter une tache (champ obligatoire)
- Marquer une tache comme terminee
- Supprimer une tache
- Filtrer: toutes, terminees, en cours
- Message si aucune tache
- Persistance des donnees (localStorage)

## Stack
- React + Vite
- JavaScript (ES6+)
- Hooks: useState, useEffect
- CSS

## Structure
- `src/App.jsx` : composant principal
- `src/components/TaskInput.jsx`
- `src/components/TaskList.jsx`
- `src/components/TaskItem.jsx`
- `src/components/Filter.jsx`
- `src/App.css` / `src/index.css`

## Installation
Pre-requis: Node.js 18+
```bash
npm install
```

## Lancer en local
```bash
npm run dev
```

## Scripts utiles
- `npm run dev` : serveur de developpement
- `npm run build` : build production
- `npm run preview` : previsualisation

## Build production
```bash
npm run build
npm run preview
```

## Donnees
Les taches sont sauvegardees dans le navigateur via `localStorage` (cle: `productivity_tasks_v1`).

## Limites
- Les donnees restent locales au navigateur (pas de base de donnees).

## User Stories couvertes
- US-01 Ajouter une tache
- US-02 Marquer une tache comme terminee
- US-03 Supprimer une tache
- US-04 Filtrer les taches
- US-05 Sauvegarder les taches
- US-06 Message si aucune tache

## Bonus possibles
- Priorite (low/medium/high)
- Date limite
- Mode sombre
- Statistiques avancees
