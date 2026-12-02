from flask import Blueprint, request, redirect, url_for, session, flash, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from database import get_db_connection

# Création du Blueprint d'authentification (permet d'isoler les routes auth de app.py)
auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/register", methods=["POST"])
def register():
    """Inscrit un nouvel utilisateur (supporte les requêtes JSON fetch et les formulaires HTML)."""
    # Récupère les données depuis un corps JSON ou un formulaire POST classique
    data = request.get_json(silent=True) or request.form

    # Nettoyage des entrées utilisateur
    nom = data.get("nom", "").strip()
    prenom = data.get("prenom", "").strip()
    email = data.get("email", "").strip().lower()
    mdp = data.get("password") or data.get("mdp") or ""

    # Vérification qu'aucun champ obligatoire n'est vide
    if not all([nom, prenom, email, mdp]):
        if request.is_json:
            return jsonify({"error": "Tous les champs sont obligatoires."}), 400
        flash("Tous les champs sont obligatoires.", "error")
        return redirect(url_for("accueil"))

    # Hachage sécurisé du mot de passe avant stockage en base
    mdp_hash = generate_password_hash(mdp)

    conn = get_db_connection()
    cur = conn.cursor()
    try:
        # Vérification de l'unicité de l'adresse email en base
        cur.execute("SELECT id FROM utilisateurs WHERE email = %s", (email,))
        if cur.fetchone():
            if request.is_json:
                return jsonify({"error": "Cet email est déjà utilisé."}), 409
            flash("Cet email est déjà utilisé.", "error")
            return redirect(url_for("accueil"))

        # Insertion du nouvel utilisateur et récupération immédiate de son ID généré
        cur.execute(
            """
            INSERT INTO utilisateurs (nom, prenom, email, mdp)
            VALUES (%s, %s, %s, %s)
            RETURNING id
            """,
            (nom, prenom, email, mdp_hash),
        )
        new_user_id = cur.fetchone()["id"]
        conn.commit()  # Validation définitive de la transaction en base

        # Ouverture de la session utilisateur dès l'inscription
        session["user_id"] = new_user_id

        if request.is_json:
            return jsonify({"message": "Inscription réussie", "user_id": new_user_id}), 201
        return redirect(url_for("drive"))

    finally:
        # Fermeture systématique du curseur et de la connexion, même en cas d'erreur
        cur.close()
        conn.close()


@auth_bp.route("/login", methods=["POST"])
def login():
    """Authentifie un utilisateur existant et initialise sa session."""
    data = request.get_json(silent=True) or request.form

    email = data.get("email", "").strip().lower()
    mdp = data.get("password") or data.get("mdp") or ""

    if not email or not mdp:
        if request.is_json:
            return jsonify({"error": "Email et mot de passe requis."}), 400
        flash("Email et mot de passe requis.", "error")
        return redirect(url_for("accueil"))

    conn = get_db_connection()
    cur = conn.cursor()
    try:
        # Recherche de l'utilisateur par email
        cur.execute("SELECT id, mdp FROM utilisateurs WHERE email = %s", (email,))
        user = cur.fetchone()

        # Vérification de l'existence du compte et correspondance du mot de passe haché
        if user is None or not check_password_hash(user["mdp"], mdp):
            if request.is_json:
                return jsonify({"error": "Email ou mot de passe incorrect."}), 401
            flash("Email ou mot de passe incorrect.", "error")
            return redirect(url_for("accueil"))

        # Stockage de l'identifiant dans le cookie de session chiffré Flask
        session["user_id"] = user["id"]

        if request.is_json:
            return jsonify({"message": "Connexion réussie", "user_id": user[0]}), 200
        return redirect(url_for("drive"))

    finally:
        cur.close()
        conn.close()


@auth_bp.route("/logout", methods=["GET"])
def logout():
    """Déconnecte l'utilisateur en vidant sa session."""
    session.clear()
    if request.is_json:
        return jsonify({"message": "Déconnexion réussie"}), 200
    return redirect(url_for("accueil"))