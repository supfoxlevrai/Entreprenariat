from flask import Blueprint, request, redirect, url_for, session, flash, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from database import get_db_connection

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or request.form

    nom = data.get("nom", "").strip()
    prenom = data.get("prenom", "").strip()
    email = data.get("email", "").strip().lower()
    mdp = data.get("password") or data.get("mdp") or ""

    if not nom or not prenom or not email or not mdp:
        if request.is_json:
            return jsonify({"error": "Tous les champs sont obligatoires."}), 400
        flash("Tous les champs sont obligatoires.", "error")
        return redirect(url_for("accueil"))

    mdp_hash = generate_password_hash(mdp)

    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute("SELECT id FROM utilisateurs WHERE email = %s", (email,))
    if cur.fetchone():
        cur.close()
        conn.close()
        if request.is_json:
            return jsonify({"error": "Cet email est déjà utilisé."}), 409
        flash("Cet email est déjà utilisé.", "error")
        return redirect(url_for("accueil"))

    cur.execute(
        "INSERT INTO utilisateurs (nom, prenom, email, mdp) VALUES (%s, %s, %s, %s) RETURNING id",
        (nom, prenom, email, mdp_hash),
    )
    new_user_id = cur.fetchone()["id"]
    conn.commit()

    cur.close()
    conn.close()

    session["user_id"] = new_user_id

    if request.is_json:
        return jsonify({"message": "Inscription réussie", "user_id": new_user_id}), 201
    return redirect(url_for("drive"))


@auth_bp.route("/login", methods=["POST"])
def login():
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

    cur.execute("SELECT id, mdp FROM utilisateurs WHERE email = %s", (email,))
    user = cur.fetchone()

    cur.close()
    conn.close()

    if user is None or not check_password_hash(user["mdp"], mdp):
        if request.is_json:
            return jsonify({"error": "Email ou mot de passe incorrect."}), 401
        flash("Email ou mot de passe incorrect.", "error")
        return redirect(url_for("accueil"))

    session["user_id"] = user["id"]

    if request.is_json:
        return jsonify({"message": "Connexion réussie", "user_id": user["id"]}), 200
    return redirect(url_for("drive"))


@auth_bp.route("/logout", methods=["GET"])
def logout():
    session.clear()
    if request.is_json:
        return jsonify({"message": "Déconnexion réussie"}), 200
    return redirect(url_for("accueil"))
