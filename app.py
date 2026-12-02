from flask import Flask, render_template, redirect, session
from dotenv import load_dotenv
from auth import auth_bp
import os

## Tout mes commentaires ont été rédigés par copilot psq jai la flemme 
# bruh

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY")

app.register_blueprint(auth_bp)

@app.route("/")
def accueil():
    return render_template("accueil.html")

@app.route("/fonctionnalite")
def fonctionnalite():
    return render_template("fonctionnalite.html")

@app.route("/security")
def security():
    return render_template("security.html")

@app.route("/aide")
def aide():
    return render_template("aide.html") ## Ce code est utilisé pour définir les routes de l'application Flask. Chaque route correspond à une URL spécifique et renvoie un modèle HTML correspondant.

@app.route("/drive")
def drive():
    print("Session actuelle :", dict(session))

    if "user_id" not in session:
        return redirect("/")
    return render_template("drive.html") ## Ce code est utilisé pour vérifier si l'utilisateur est connecté avant d'accéder à la page du drive. Si l'utilisateur n'est pas connecté, il sera redirigé vers la page d'accueil.

@app.route("/editeur")
def editeur():
    if "user_id" not in session:
        return redirect("/")

    return render_template("editeur.html")
                                            ## Ce code est utilisé pour vérifier si l'utilisateur est connecté avant d'accéder à la page de l'éditeur. Si l'utilisateur n'est pas connecté, il sera redirigé vers la page d'accueil.

if __name__ == "__main__":
    app.run(debug=True, port = 5001) ## Ce code est utilisé pour exécuter l'application Flask en mode débogage, ce qui permet de voir les erreurs et les messages de débogage dans la console.