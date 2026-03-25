# Digital Hub — Test Technique

Ce projet est une implémentation d’un composant React permettant d’afficher une liste de candidatures sous forme de cartes, en respectant des contraintes précises de design et de logique métier.

##  Stack utilisée

- React (Vite)
- Tailwind CSS

---

##  Fonctionnalités implémentées

- Affichage d’une liste de candidatures
- Badge de score dynamique :
    - Vert si score ≥ 60
    - Orange si score ≥ 40
    - Rouge si score < 40
- Bouton « Évaluer » :
    - Désactivé si score < 30
    - Style grisé avec Tailwind
- Responsive design :
    - 1 colonne sur mobile
    - 2 colonnes sur desktop
- Respect strict de la contrainte visuelle du badge (coins asymétriques)

---

##  Structure du projet



```text
src/
 ├── components/
 │    └── CandidateCard.jsx
 ├── data/
 │    └── candidates.js
 ├── App.jsx
 └── main.jsx
 ```



---

##  Mes choix techniques

### 1. Responsive

J’ai utilisé les classes Tailwind `grid grid-cols-1 md:grid-cols-2` pour gérer le responsive.  
Par défaut, Tailwind applique `grid-cols-1`, ce qui permet d’avoir une seule colonne sur mobile.  
Ensuite, la classe `md:grid-cols-2` permet de passer à deux colonnes à partir du breakpoint medium (768px).

Ce choix est pertinent car il respecte l’approche mobile-first de Tailwind et évite l’utilisation de media queries personnalisées, ce qui simplifie le code et améliore sa lisibilité.

---

### 2. Logique du badge et du bouton

Pour le badge, j’ai implémenté une fonction `getBadgeColor()` qui retourne une classe Tailwind en fonction du score :

- `bg-green-500` si score ≥ 60
- `bg-orange-400` si score ≥ 40
- `bg-red-500` sinon

Pour le bouton « Évaluer », j’ai utilisé une variable `isDisabled` basée sur la condition `score < 30`.  
Cette variable est utilisée à la fois pour :

- définir l’attribut `disabled`
- appliquer un style conditionnel (gris + curseur désactivé)

Extrait du code :

```jsx
const getBadgeColor = () => {
  if (score >= 60) return "bg-green-500";
  if (score >= 40) return "bg-orange-400";
  return "bg-red-500";
};

const isDisabled = score < 30;

<button
  disabled={isDisabled}
  className={`px-4 py-2 rounded text-white
    ${isDisabled
      ? "bg-gray-300 cursor-not-allowed"
      : "bg-blue-500 hover:bg-blue-600"
    }`}
>
  Évaluer
</button>