# Invoxia

**Application full-stack de facturation basée sur l'intelligence artificielle.** La facturation en pilote automatique.

Prenez un reçu en photo : Gemini le convertit en facture ou en note de frais pré-remplie. Obtenez un récapitulatif clair de vos revenus, rédigez des relances de paiement personnalisées et ajoutez des notes professionnelles à vos factures, sans ressaisie ni rédaction manuelle.

> **Projet en cours de développement.** Le client React est construit sur une API simulée. Le serveur (Express, PostgreSQL) et les assistants Gemini arrivent ensuite.

## Aperçu

![Page d'accueil](docs/screenshots/landing.png)

| Connexion                                | Inscription                                   |
| ---------------------------------------- | --------------------------------------------- |
| ![Connexion](docs/screenshots/login.png) | ![Inscription](docs/screenshots/register.png) |

## État d'avancement

| Statut   | Fonctionnalité                                                                                               |
| -------- | ------------------------------------------------------------------------------------------------------------ |
| Terminé  | Page d'accueil avec aperçu produit animé                                                                     |
| Terminé  | Authentification côté client : inscription, connexion, session, routes protégées, validation des formulaires |
| Terminé  | API simulée (mock) avec persistance de session                                                               |
| Terminé  | Composants UI sur mesure, accessibilité (navigation clavier, `prefers-reduced-motion`)                       |
| En cours | Tableau de bord                                                                                              |
| Prévu    | CRM clients, factures (lignes, taxes, remises, multidevise), export PDF                                      |
| Prévu    | Paiements et rapprochement, dépenses, catalogue de services, rapports et export CSV                          |
| Prévu    | Serveur Express, base PostgreSQL, authentification JWT en cookie HTTP-only                                   |
| Prévu    | Assistants IA (voir ci-dessous)                                                                              |

## Assistants IA (Gemini), prévus

- **Numérisation de reçus** : Gemini Vision transforme une image ou un PDF en facture ou note de frais pré-remplie.
- **Synthèse d'activité** : récapitulatif clair du chiffre d'affaires mensuel à partir de vos données.
- **Rappels de paiement** : e-mails personnalisés selon la facture et le client (ton amical, ferme ou définitif).
- **Rédacteur de notes** : descriptions de services et conditions de paiement générées en quelques secondes.

## Stack technique

**Client (actuel)**

- React 19, Vite, React Router
- Tailwind CSS v4, Framer Motion, Lucide React
- Axios
- Vitest, Testing Library, ESLint

**Serveur (prévu)** : Node.js, Express, PostgreSQL (Neon), JWT + bcrypt

**IA (prévu)** : Google Gemini (Vision et génération de texte)

## Installation en local

```bash
git clone https://github.com/idriss-enone/invoxia.git
cd invoxia/client
npm install
cp .env.example .env
npm run dev
```

L'application est servie sur `http://localhost:5173`.

## Mode démonstration

Avec `VITE_USE_MOCK=true` dans `client/.env`, l'application fonctionne sans serveur : les appels réseau sont simulés et la session est conservée dans le `sessionStorage` du navigateur (elle disparaît à la fermeture de l'onglet).

- **E-mail** : `demo@invoxia.cm`
- **Mot de passe** : `Demo1234!`

## Structure du dépôt

```
invoxia/
├── client/    # Application React
└── server/    # API Express (à venir)
```

## Licence

MIT
