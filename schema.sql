CREATE TABLE IF NOT EXISTS utilisateurs (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(255) NOT NULL,
    prenom VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    mdp TEXT NOT NULL,
    est_premium BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS fichiers (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    nom VARCHAR(255) NOT NULL, -- Nom affiché dans le tableau html
    nom_stockage VARCHAR(255) NOT NULL UNIQUE, -- Nom affiché dans le disque dur
    date_ajout TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    type_fichier VARCHAR(100) NOT NULL, -- Type affiché dans la colonne Type du tableau html
    taille BIGINT,
    est_partage BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_fichier_utilisateur
        FOREIGN KEY (user_id)
        REFERENCES utilisateurs(id)
        ON DELETE CASCADE
);

/* TEXT -> VARCHAR(...) pour les champs courts bornés (mdp reste en TEXT pour le hash) */
/* offre (varchar) -> est_premium (BOOLEAN : TRUE / FALSE) */
/* DATE DEFAULT CURRENT_DATE -> TIMESTAMP DEFAULT CURRENT_TIMESTAMP : PostgreSQL dispose d'un vrai type
   TIMESTAMP natif qui conserve la date et l'heure exacte pour un tri chronologique précis. */
/* est_sauvarge -> est_partage */