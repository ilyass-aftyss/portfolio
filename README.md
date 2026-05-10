# Portfolio — Ilyass Aftyss

## Lancer en local

### Prérequis
- Node.js 18+ (https://nodejs.org)
- npm (inclus avec Node.js)

### Installation et démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
```

Ouvrez ensuite http://localhost:3000 dans votre navigateur.

### Build de production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    layout/       Navigation flottante
    sections/     Hero, About, Experience, Projects, Skills, Education, Contact
    ui/           Composants UI (shadcn)
  pages/          Page principale Portfolio
  assets/         Images (photo de profil)
  index.css       Thème dark futuriste
  main.tsx        Point d'entrée React
public/
  images/         Images des projets
  favicon.svg
```

## Stack
- React 19 + Vite 7
- Tailwind CSS v4
- Framer Motion (animations)
- Lucide React + React Icons
- Wouter (routing)
