# Invoxia

Application full-stack de facturation basée sur l'intelligence artificielle. Prenez un reçu en photo : Gemini le convertit en facture ou en note de frais pré-remplie. Obtenez un récapitulatif clair de vos revenus, rédigez des rappels de paiement personnalisés et ajoutez des notes professionnelles à vos factures, sans ressaisie ni rédaction manuelle. Ces assistants reposent sur un socle de facturation complet : clients, factures, paiements, dépenses et tableau de bord analytique.

## Stack technique

- **Frontend** : React, Tailwind CSS v4, kit de composants développé sur mesure
- **Backend** : Node.js, Express
- **Base de données** : PostgreSQL (Neon)
- **IA** : Google Gemini (Gemini Vision pour la numérisation de reçus, génération de texte)
- **Sécurité** : JWT, bcrypt, cookies HTTP-only

## Fonctionnalités

### Assistants IA (Gemini)

- **Numérisation de reçus** : Gemini Vision transforme une image ou un PDF de reçu en facture ou note de frais pré-remplie, sans ressaisie.
- **Synthèse d'activité** : présentation claire et concise du chiffre d'affaires mensuel à partir de vos données.
- **Rappels de paiement** : e-mails de rappel personnalisés selon la facture et le client (ton amical, ferme ou définitif).
- **Rédacteur de notes** : génération de descriptions de services professionnels et de conditions de paiement.

### Sécurité et compte

- **Authentification utilisateur** : JWT + bcrypt, session sécurisée par cookies HTTP-only, routes protégées et connexion automatique.

### Clients et facturation

- **CRM client** : ajout, modification et suppression de clients, avec historique complet des factures et soldes impayés.
- **Éditeur de factures en direct** : lignes de facture modifiables en temps réel, totaux automatiques, taxes, remises et gestion multidevises.
- **Numérotation et statuts automatiques** : numéros de facture propres à chaque utilisateur, suivi des statuts brouillon / envoyée / payée / en retard.
- **Export PDF** : factures PDF propres et prêtes à imprimer.
- **Catalogue de services** : lignes de facture réutilisables, ajoutables à n'importe quelle facture en un clic.

### Finances

- **Journal des paiements** : enregistrement des paiements avec rapprochement automatique des factures payées.
- **Suivi des dépenses** : dépenses professionnelles classées par catégorie, avec totaux mensuels.

### Analyse et rapports

- **Tableau de bord analytique** : chiffre d'affaires, encours, indicateur de recouvrement, ancienneté des créances et principaux clients.
- **Rapports et export CSV** : chiffre d'affaires vs dépenses, ventilation par statut, export CSV en un clic.

## Architecture

```
React + Tailwind v4  ──HTTPS──▶  Express (auth, API, calculs)  ──▶  PostgreSQL
                                          │
                                          └──▶  Google Gemini (Vision + texte)
```

La clé d'API Gemini reste côté serveur : le client ne communique jamais directement avec le modèle. Les montants, taxes, remises et soldes sont calculés côté serveur de façon déterministe ; l'IA intervient pour comprendre des documents, rédiger et synthétiser.

## Installation

```bash
git clone <url-du-depot>
cd invoxia

# Backend
cd server
npm install
cp .env.example .env
npm run dev

# Frontend
cd ../client
npm install
npm run dev
```

## Variables d'environnement

Fichier `server/.env` :

```env
DATABASE_URL=postgresql://...
JWT_SECRET=une-cle-secrete-longue
GEMINI_API_KEY=votre-cle-gemini
CLIENT_URL=http://localhost:5173
```

## Contact

- Nom : _à compléter_
- E-mail : _à compléter_
- LinkedIn : _à compléter_

## Licence

MIT
