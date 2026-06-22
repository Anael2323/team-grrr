# Team Grrr

Site communautaire premium pour écrire son histoire, publier des Chroniques, gagner de la réputation, obtenir des badges et laisser son héritage dans la Meute.

## Stack prévue

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL
- Authentification utilisateur avec NextAuth/Auth.js

## Démarrage

```bash
npm install
cp .env.example .env
npm run dev
```

## Installation locale et note environnement Codex

L'environnement Codex actuel peut bloquer l'installation de packages npm scoped avec une erreur `403 Forbidden`, notamment `@prisma/client` et `@auth/prisma-adapter`. Ce blocage vient de la politique d'accès au registre npm de l'environnement, pas de la configuration du projet.

Pour installer Team Grrr, utilisez un environnement local ou CI où npm peut accéder aux packages scoped nécessaires, puis lancez :

```bash
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```
