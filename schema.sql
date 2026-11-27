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
    user_id UNIQUE INTEGER NOT NULL,
    id_parent INTEGER, -- NULL si le dossier est à la racine
    nom_dossier VARCHAR(255) NOT NULL, -- Nom affiché dans le tableau html
    nom_stockage VARCHAR(255) NOT NULL UNIQUE, -- Nom affiché dans le disque dur
    date_ajout TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    taille BIGINT,
    est_partage BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_dossier_utilisateur
        FOREIGN KEY (user_id)
        REFERENCES utilisateurs(id)
        ON DELETE CASCADE, -- A quel utilisateur appartient le dossier 

    CONSTRAINT fk_dossier_parent
        FOREIGN KEY (id_parent, user_id)
        REFERENCES dossiers(id_dossier, user_id)
        ON DELETE CASCADE, -- A quel dossier appartient le dossier, garantissant que le parent appartient au même utilisateur
);

CREATE TABLE IF NOT EXISTS fichiers (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    nom VARCHAR(255) NOT NULL, -- Nom affiché dans le tableau html
    nom_stockage VARCHAR(255) NOT NULL UNIQUE, -- Nom affiché dans le disque dur
    date_ajout TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    id_parent INTEGER REFERENCES dossiers(id_dossier) ON DELETE SET NULL,
    type_fichier VARCHAR(100) NOT NULL, -- Type affiché dans la colonne Type du tableau html
    taille BIGINT,
    est_partage BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_fichier_utilisateur
        FOREIGN KEY (user_id)
        REFERENCES utilisateurs(id)
        ON DELETE CASCADE -- A quel utilisateur appartient le fichier

    CONSTRAINT fk_fichier_dossier
        FOREIGN KEY (id_dossier, user_id)
        REFERENCES dossiers(id_dossier, user_id)
        ON DELETE SET NULL 
);



/* TEXT -> VARCHAR(...) pour les champs courts bornés (mdp reste en TEXT pour le hash) */
/* offre (varchar) -> est_premium (BOOLEAN : TRUE / FALSE) */
/* DATE DEFAULT CURRENT_DATE -> TIMESTAMP DEFAULT CURRENT_TIMESTAMP : PostgreSQL dispose d'un vrai type
   TIMESTAMP natif qui conserve la date et l'heure exacte pour un tri chronologique précis. */
/* est_sauvarge -> est_partage */