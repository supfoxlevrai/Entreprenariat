from database import get_db_connection

connexion = get_db_connection()

curseur = connexion.cursor()

curseur.execute("SELECT * FROM utilisateurs")

print(curseur.fetchall())

curseur.close()
connexion.close()


