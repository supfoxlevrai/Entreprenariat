$(document).ready(function() {
    $("#premium").click(function() {
        $(".click").css("opacity", "0");
        setTimeout(function() {
            $(".click").css("display", "none");
        }, 400);

        $(".overlay").css("display", "block");
        $(".offre").css("display", "block");

        setTimeout(function() {
            $(".overlay").css("opacity", "1");
            $(".offre").css("opacity", "1");
        }, 50);
    });

    if (window.location.hash === "#premium_offre") {
        $("#premium").trigger("click");

        history.replaceState(null, "", "/");
    }

    $("#boutonfermer").on("click", function () {
        history.back();
    });
    
    $("#boutonfermer").click(function() {
        $(".offre").css("opacity", "0");
        $(".overlay").css("opacity", "0");

        setTimeout(function() {
            $(".offre").css("display", "none");
            $(".overlay").css("display", "none");
            $(".click").css("display", "");

            setTimeout(function() {
                $(".click").css("opacity", "1");
            }, 10);
        }, 100);
    });

    $("#logo").click(function() {
        window.open("/static/assets/logocloud.png", "_blank");
    });

    $("#rejoindre").click(function(event) {
        event.preventDefault();
        $(".click").css("opacity", "0");

        setTimeout(function() {
            $(".click").css("display", "none");
        }, 400);

        $(".overlay").css("display", "block");
        $(".fenetre_connexion").css("display", "block");

        setTimeout(function() {
            $(".fenetre_connexion").css("opacity", "1");
            $(".overlay").css("opacity", "1");
        }, 50);
    });

    $("#bouton_fermer_login").click(function() {
        $(".fenetre_connexion").css("opacity", "0");
        $(".overlay").css("opacity", "0");

        setTimeout(function() {
            $(".fenetre_connexion").css("display", "none");
            $(".overlay").css("display", "none");
            $(".click").css("display", "");

            setTimeout(function() {
                $(".click").css("opacity", "1");
            }, 50);
        }, 400);
    });

    function verifierMail() {
        let mail = $("#email").val();
        let formatMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (formatMail.test(mail) && $("#email")[0].validity.valid) {
            $("#email").removeClass("erreur");
            $("#erreur_mail").text("");
        } else {
            $("#email").addClass("erreur");
            $("#erreur_mail").text("Adresse e-mail invalide");
        }
    }

    function verifierMdp() {
        let mdp = $("#password").val();

        if (mdp.length >= 8 && mdp.length <= 200) {
            $("#password").removeClass("erreur");
            $("#erreur_mdp").text("");
        } else {
            $("#password").addClass("erreur");
            $("#erreur_mdp").text("Les mots de passe doivent contenir entre 8 et 200 caractères.");
        }
    }

    $("#email").on("input", verifierMail);
    $("#password").on("input", verifierMdp);

    $("#formulaire_connexion").prop("noValidate", true);

    $("#formulaire_connexion").on("submit", function(event) {
    verifierMail();
    verifierMdp();

    if ($("#email").hasClass("erreur") || $("#password").hasClass("erreur")) {
        event.preventDefault();
    }
    });

});
