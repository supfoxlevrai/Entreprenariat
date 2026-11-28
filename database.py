#sert de pont réutilisable par toute l'équipe pour interroger PostgreSQL

import os
import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv

# Charge en mémoire les paires CLÉ=VALEUR du fichier .env situé à la racine
load_dotenv(override=True)
#override=True permet de forcer le rechargement des variables d'environnement même si elles sont déjà définies dans le système d'exploitation.
#De ce fait, celle par défaut (postgres) est remplacée par celle de l'utilisateur (.env) pour éviter les erreurs de connexion.

def get_db_connection():
    """
    Ouvre et retourne une nouvelle connexion à la base PostgreSQL
    en utilisant les paramètres définis dans le fichier .env.
    """
    return psycopg2.connect(
        host=os.getenv("DB_HOST"),         # Adresse du serveur (ex: localhost)
        port=os.getenv("DB_PORT"),         # Port d'écoute PostgreSQL (5432 par défaut)
        dbname=os.getenv("DB_NAME"),       # Nom de la base (vcloud)
        user=os.getenv("DB_USER"),         # Identifiant SQL (ex: postgres)
        password=os.getenv("DB_PASSWORD"), # Mot de passe associé
        cursor_factory=RealDictCursor,     # Tous les curseurs issus de cette connexion renverront des dicts (dictionnaires)
        client_encoding="UTF8"             # Force l'encodage
    )

# Ce bloc ne s'exécute QUE si on lance directement "python database.py" dans le terminal.
# Il est ignoré lorsque ce fichier est importé depuis app.py, auth.py ou files.py.
if __name__ == "__main__":
    try:
        # Tentative d'ouverture de la connexion
        conn = get_db_connection()
        print("Connexion PostgreSQL réussie !")
        
        # Toujours fermer la connexion après usage pour ne pas saturer le serveur SQL
        conn.close()
    except Exception as e:
        # Capture toute erreur (mauvais mot de passe, base 'vcloud' inexistante, service arrêté...)
        print(f"Erreur de connexion : {repr(e)}")
