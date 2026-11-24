-- NOTE ÉQUIPE : Par défaut, SQLite désactive la vérification des clés étrangères (FOREIGN KEY)
-- pour des raisons de rétrocompatibilité. Il faut obligatoirement exécuter
-- "PRAGMA foreign_keys = ON;" à chaque ouverture de connexion côté Python
-- pour que la contrainte (et le ON DELETE CASCADE) soit réellement appliquée.


CREATE TABLE IF NOT EXISTS utilisateurs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL,
    prenom TEXT NOT NULL NOT NULL,
    email TEXT NOT NULL UNIQUE NOT NULL,
    date_inscription TEXT DEFAULT CURRENT_TIMESTAMP,
    mdp TEXT NOT NULL;
    est_premium INTEGER NOT NULL DEFAULT 0;
)

CREATE TABLE IF NOT EXISTS fichiers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    nom TEXT NOT NULL, --Nom affiché dans le tableau html
    nom_stockage TEXT NOT NULL UNIQUE, --Nom affiché dans le disque dur
    date_ajout TEXT DEFAULT CURRENT_TIMESTAMP ,
    type_fichier TEXT NOT NULL, --Type affiché dans la colonne Type du tableau html
    taille INTEGER ;
    est_partage INTEGER NOT NULL DEFAULT 0;
    CONSTRAINT fk_fichier_utilisateur
        FOREIGN KEY (utilisateur_id) 
        REFERENCES utilisateurs(id)
        ON DELETE CASCADE
)

/*VARCHAR -> TEXT*/
/*offre(varchar) -> est_premium (1/0)*/
/*DATE DEFAULT (CURRENT_DATE)  -> TEXT DEFAULT CURRENT_TIMESTAMP car SQLite n'a pas de type DATE natif 
(stockage réel en TEXT) et l'horodatage complet assure un tri chronologique précis.*/
/*est_sauvarge -> est_partager*/