DROP TABLE IF EXISTS fichiers, dossiers, utilisateurs;

CREATE TABLE IF NOT EXISTS utilisateurs (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(255) NOT NULL,
    prenom VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    mdp TEXT NOT NULL,
   est_premium BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS dossiers (
    id_dossier SERIAL PRIMARY KEY,
    -- CORRECTION 1 : Retrait du UNIQUE sur user_id seul
    -- (sinon un utilisateur n'aurait droit qu'à un seul dossier dans tout le site).
    user_id INTEGER NOT NULL,
    id_parent INTEGER, -- NULL si le dossier est à la racine
    nom_dossier VARCHAR(255) NOT NULL, -- Nom affiché dans le tableau html
    -- OPTIMISATION 1 : Suppression de 'nom_stockage' et 'taille' sur les dossiers.
    -- Les dossiers sont virtuels en BDD (les fichiers seront stockés à plat dans uploads/ via UUID)
    -- et la taille d'un dossier se calcule dynamiquement via SUM(taille) sans risque de désynchronisation.
    date_ajout TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    est_partage BOOLEAN NOT NULL DEFAULT FALSE,
    -- CORRECTION 2 : Contrainte d'unicité composite indispensable pour que PostgreSQL autorise
    -- les clés étrangères composées (id_parent, user_id) ci-dessous.
    CONSTRAINT uq_dossier_utilisateur UNIQUE (id_dossier, user_id),
    CONSTRAINT fk_dossier_utilisateur
        FOREIGN KEY (user_id)
        REFERENCES utilisateurs(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_dossier_parent
        FOREIGN KEY (id_parent, user_id)
        REFERENCES dossiers(id_dossier, user_id)
        ON DELETE CASCADE -- Suppression en cascade des sous-dossiers lors de la suppression d'un parent
);

CREATE TABLE IF NOT EXISTS fichiers (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    nom VARCHAR(255) NOT NULL, -- Nom affiché dans le tableau html
    nom_stockage VARCHAR(255) NOT NULL UNIQUE, -- Nom affiché dans le disque dur
    date_ajout TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- CORRECTION 4 : Retrait du 'REFERENCES dossiers(id_dossier)' en ligne qui faisait doublon
    -- avec la contrainte composite 'fk_fichier_dossier' déclarée en bas de table.
    id_parent INTEGER, -- NULL si le fichier est à la racine
    type_fichier VARCHAR(100) NOT NULL, -- Type affiché dans la colonne Type du tableau html
    taille BIGINT,
    est_partage BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_fichier_utilisateur
        FOREIGN KEY (user_id)
        REFERENCES utilisateurs(id)
        ON DELETE CASCADE,
    -- CORRECTION 4 : Alignement du nom de colonne sur 'id_parent' (au lieu de 'id_dossier' inexistant ici)
    -- et passage en ON DELETE CASCADE pour supprimer les fichiers contenus si leur dossier parent est supprimé.
    CONSTRAINT fk_fichier_dossier
        FOREIGN KEY (id_parent, user_id)
        REFERENCES dossiers(id_dossier, user_id)
        ON DELETE CASCADE
);