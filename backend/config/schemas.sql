CREATE IF NOT EXISTS TABLE utilisateurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    date_inscription DATE DEFAULT (CURRENT_DATE),
    mdp VARCHAR(100) NOT NULL;
    offre VARCHAR(100) DEFAULT(GRATUIT);
)

CREATE IF NOT EXISTS TABLE fichiers (
    numero INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT FOREIGN KEY (utilisateurs)
    nom VARCHAR(100) NOT NULL,
    date_ajout DATE DEFAULT (CURRENT_DATE),
    type_fichier VARCHAR(100) NOT NULL,
    taille VARCHAR(100) ;
    est_sauvegarde BOOlEAN;
)

/*
files : id, user_id (clé étrangère), nom_affichage, nom_stockage, type_mime, taille, date_ajout, est_partage (booléen).

(Optionnel selon votre périmètre : une table shares si le partage se fait par lien public ou vers un utilisateur précis).

*/