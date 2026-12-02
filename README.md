# Entreprenariat - Projet Cloud Étudiant / Université — SAÉ BUT Informatique
> Projet à valider ! 

## 1. Objectifs du Projet & Cadre Entrepreneuriat

Ce projet s'inscrit dans le cadre du module **Projets Entrepreneuriaux** (encadré par **Miveck Djona**). L'objectif est de se mettre dans la peau de fondateurs de startup afin de concevoir, développer et valider une solution numérique répondant à un besoin réel du monde étudiant.
 
### Objectifs pédagogiques et entrepreneuriaux

- Faire émerger une idée à partir d'un problème concret rencontré au quotidien.
- Construire une vision produit claire ainsi qu'un modèle économique viable.
- Concevoir et développer un **MVP (Minimum Viable Product)** fonctionnel.
- Tester la solution auprès de véritables utilisateurs.
- Améliorer le produit grâce aux retours obtenus.
- Présenter la solution lors d'un pitch final devant un jury.

### Méthodologie du projet

#### Phase 1 :  Identification du besoin

Identifier les difficultés rencontrées par les étudiants concernant :

> ***(peut aller demander directement aux étudiants)***

- Le stockage des cours et projets.
- Le partage de fichiers entre camarades.
- L'organisation des ressources pédagogiques.
- La collaboration lors des travaux de groupe.

#### Phase 2 : Étude de marché & Modèle économique

Analyse de l'existant :

> ***(peut aller demander directement aux étudiants)***
- Google Drive
- OneDrive
- Discord
- Dropbox
- Nextcloud

Définition :

- De la cible utilisateur.
- De la proposition de valeur.
- Du positionnement du produit.
- Du modèle économique.

(-> "En tant que...je souhaite...afin que")

#### Phase 3 : Développement du MVP

Création d'une première version fonctionnelle permettant de valider les principales hypothèses du projet.

Le MVP doit permettre :

- Le **stockage** de fichiers.
- L'**organisation** en dossiers.
- Le **partage** et la gestion des droits.
- La **consultation** de l'historique des actions.

#### Phase 4 : Tests Utilisateurs & Itérations

Le produit sera testé auprès d'étudiants afin de :

- Recueillir leurs retours.
- Identifier les points d'amélioration.
- Prioriser les évolutions.
- Faire évoluer le MVP vers une version plus aboutie.


### Pitch Final

À la fin du projet, l'équipe présentera :

- La problématique identifiée.
- L'analyse de marché réalisée.
- Le modèle économique retenu.
- Une démonstration fonctionnelle du produit.
- Les résultats des expérimentations utilisateurs.
- Les perspectives d'évolution.

L'exercice sera présenté comme un véritable **pitch de startup** devant un jury.

---

## 2. Vision & Analyse de Marché

### Problème

Aujourd'hui, les étudiants utilisent principalement des plateformes comme **Google Drive**, **OneDrive** ou **Discord** pour stocker leurs documents et collaborer.

Cependant, ces solutions présentent plusieurs limites.

#### Stockage saturé & Paywalls

Les espaces gratuits sont rapidement saturés, obligeant les utilisateurs à :

- Souscrire à un abonnement payant.
- Créer plusieurs comptes.
- Supprimer régulièrement des fichiers.

#### Désorganisation sur Discord

Discord est très efficace pour communiquer mais peu adapté à :

- L'archivage de cours.
- La gestion documentaire.
- Le suivi des versions de projet.
- La recherche rapide de fichiers anciens.

#### Confidentialité & Dépendance

Les documents académiques sont hébergés sur des infrastructures tierces :

- Sans maîtrise complète des données.
- Avec une dépendance aux politiques des plateformes.
- Sans possibilité de personnalisation avancée.

### Solution & Offre

Développer un **cloud personnel et universitaire** pensé pour les besoins académiques.

La plateforme vise à :

- Centraliser l'ensemble des cours.
- Simplifier le partage des documents.
- Faciliter le travail collaboratif.
- Offrir un meilleur contrôle des données.
- Éviter les limitations arbitraires imposées par les grands services cloud.

> **Angle de pitch**
>
> *« Votre cloud universitaire : stockez, révisez et collaborez sans limite ni abonnement. »*

### Cible

- Étudiants
- Groupes de TP
- Associations étudiantes
- BDE
- Enseignants
- Tuteurs pédagogiques

### Business Model

#### Offre Freemium / Auto-hébergée

- Installation gratuite.
- Hébergement sur une machine personnelle ou un serveur local.
- Contrôle total des données.

#### Offre Campus / Clé en main

- Hébergement géré.
- Maintenance et sauvegardes automatisées.
- Licence ou abonnement destiné aux associations et structures universitaires.

---

## 3. Spécifications Techniques (MVP)

### Fonctionnalités Clés

#### Gestion des cours & projets

- Upload de fichiers.
- Téléchargement de fichiers.
- Création de dossiers.
- Organisation des TP, projets et ressources pédagogiques.

#### Collaboration & Gestion des Droits

- Partage de fichiers et dossiers.
- Gestion des autorisations d'accès.
- Lecture seule.
- Modification/écriture.

#### Traçabilité

- Historique des actions.
- Suivi des modifications.
- Identification des contributeurs.
- Journal des événements importants.

### Évolutions Futures

Fonctionnalités envisagées après validation du MVP :

- Prévisualisation de documents PDF.
- Gestion de versions des fichiers.
- Quotas de stockage par utilisateur.
- Gestion de groupes de travail.
- Notifications de partage.
- Synchronisation multi-appareils.
- Application mobile.

### Stack Technique (proposition)

#### Backend

- Java

#### Frontend

- PHP
- HTML / CSS
- JavaScript

#### Base de Données

- SQL

Contenu stocké :

- Métadonnées des fichiers.
- Arborescence des dossiers.
- Gestion des droits.
- Historique des actions.
- Informations utilisateurs.

### Scripts & Outils

#### Scripts Bash

Utilisés pour :

- Les sauvegardes automatiques.
- Les tâches d'administration.
- La maintenance du serveur.

#### Module Python 


Utilisé pour :

- L'analyse du stockage.
- La génération de statistiques.
- La visualisation de l'espace disque utilisé.

---

## 4. Architecture du Projet (proposition)

```text
.
├── backend/       # Application Java (gestion logique & droits)
├── frontend/      # Interface web PHP
├── database/      # Schémas et scripts SQL
├── scripts/
│   ├── backup/    # Scripts Bash de sauvegarde
│   └── analytics/ # Scripts Python d'analyse du stockage
└── README.md
```

---

## 5. Validation du Projet

### Indicateurs de Réussite

Le projet sera considéré comme réussi si :

- Les utilisateurs peuvent stocker et récupérer leurs fichiers.
- Le partage sécurisé fonctionne correctement.
- Les droits d'accès sont respectés.
- Les sauvegardes sont automatisées.
- Les tests utilisateurs montrent un gain de simplicité par rapport aux solutions utilisées habituellement.

### Retours Utilisateurs Attendus

Les expérimentations devront permettre de mesurer :

- La facilité d'utilisation.
- La rapidité d'accès aux documents.
- L'utilité des fonctionnalités collaboratives.
- La pertinence de la solution face à Google Drive ou Discord.

---

## 6. Conclusion

Le **Cloud Étudiant / Université** a pour ambition de proposer une alternative simple, collaborative et maîtrisée aux outils actuellement utilisés par les étudiants. En combinant une approche technique solide à une démarche entrepreneuriale fondée sur l'expérimentation et l'itération, le projet vise à répondre à un besoin concret tout en respectant les objectifs de la SAÉ.

> **« Votre cloud universitaire : centralisez vos cours, collaborez efficacement et gardez le contrôle de vos données. »**

---

***Votre nuage universitaire, pensé par des étudiants pour les étudiants .***





