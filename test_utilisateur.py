from database import get_db_connection
from werkzeug.security import generate_password_hash

conn = get_db_connection()
cur = conn.cursor()

nom = "Laksh"
prenom = "Pravin"
email = "pravin.laksh@gmail.com"
mdp = generate_password_hash("Test1234")

cur.execute("""
    INSERT INTO utilisateurs (nom, prenom, email, mdp)
    VALUES (%s, %s, %s, %s)
    ON CONFLICT (email) DO UPDATE SET mdp = EXCLUDED.mdp
""", (nom, prenom, email, mdp))

conn.commit()

cur.close()
conn.close()

print("Utilisateur test disponible.")