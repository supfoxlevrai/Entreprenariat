
    let logo = document.querySelector("#logo");
    function decalage(URL) {
        logo.style.transform = "translateX(-250px)";

        setTimeout(function() {
            window.location = URL;
        }, 1000);
    }

    let editeur = ace.edit("editor");
    editeur.setTheme("ace/theme/chrome");
    editeur.session.setMode("ace/mode/text");
    let Nom_fichier=document.getElementById("Nom_fichier");
    let BoutonnouveauF=document.getElementById("Boutondossier");
    let DivNouveauNom=document.querySelector(".Nouveau_fichier");
    let overlay=document.querySelector(".overlay")
    let creerFichier = document.getElementById("creerFichier");
    let inputNom = document.getElementById("nom");



    BoutonnouveauF.addEventListener("click", ()=>{
        DivNouveauNom.style.display = "block";
        overlay.style.display = "block";
        setTimeout(()=>{
            DivNouveauNom.style.opacity=1;
            overlay.style.opacity=1;
        }, 50);
    })
    

    function fermerFenetre() {

        DivNouveauNom.style.opacity = 0;
        overlay.style.opacity = 0;

        setTimeout(() => {
            DivNouveauNom.style.display = "none";
            overlay.style.display = "none";
        }, 50);

        inputNom.value = "";
    }

    annulerFichier.addEventListener("click", () => {
        fermerFenetre();
    });

    creerFichier.addEventListener("click", () => {
        
        let nom = inputNom.value.trim();

        if (nom === "") {
            alert("Veuillez entrer un nom de fichier.");
            return;
        }

        let liFichier = document.createElement("li");
        liFichier.textContent = nom;
        liFichier.classList.add("fichierExplorateur");

        let liste = document.querySelector(".liste");
        liste.append(liFichier);

        liFichier.addEventListener("click", () => {

            selectionnerFichier(liFichier);
            editeur.setValue("", -1);
            let langage = ace.require("ace/ext/modelist").getModeForPath(nom).mode;
            editeur.session.setMode(langage);
            Nom_fichier.textContent = nom;
        });

        fermerFenetre();
        liFichier.click();
    });

    let fichierSelectionne = null;

    function selectionnerFichier(element) {
        if (fichierSelectionne !== null) {
            fichierSelectionne.classList.remove("selectionne");
        }

        element.classList.add("selectionne");
        fichierSelectionne = element;
    }

    const input = document.querySelector(".ajout input");
    const liste = document.querySelector(".listeFichiers");
    input.addEventListener("change", (e) => {
        const fichiers = e.target.files;
        for (let i = 0; i < fichiers.length; i++) {

            const fichier = fichiers[i];
            const nom = fichier.name;
            const tailleKo = (fichier.size / 1024).toFixed(2) + " Ko";
            console.log("Nom :", nom);
            console.log("Taille :", tailleKo); 
            const element = document.createElement("div");
            element.textContent = nom;
            element.classList.add("fichierExplorateur");
            liste.append(element);
            
            element.addEventListener("click", async () => {
            selectionnerFichier(element);
            let contenu = await fichier.text();
            editeur.setValue(contenu, -1);
            let langage = ace.require("ace/ext/modelist").getModeForPath(nom).mode;
            editeur.session.setMode(langage);
            Nom_fichier.textContent=nom;

});
        }

    });
    const inputDossier = document.querySelector(".ajoutDossier input");
    let dossiers = {};
    inputDossier.addEventListener("change", (e) => {
        const fichiers = e.target.files;
        for (let i = 0; i < fichiers.length; i++) {
            const fichier = fichiers[i];
            console.log(fichier.webkitRelativePath);
            const chemin=fichier.webkitRelativePath;
            let parties = chemin.split("/");
            let niveau = document.querySelector(".liste");
            let cheminActuel = "";
            let j = 0;

            while (j < parties.length - 1) {
                cheminActuel += (j === 0 ? "" : "/") + parties[j];
                if (dossiers[cheminActuel]) {
                    niveau = dossiers[cheminActuel];
                } 
                

                else {
                    let li = document.createElement("li");
                    let ul = document.createElement("ul");
                    let titre = document.createElement("span");

                    let nomDossier = parties[j];
                    titre.textContent = nomDossier + "▾ ";
                    titre.style.cursor = "pointer";
                    li.append(titre);
                    li.append(ul);
                    niveau.append(li);
                    titre.addEventListener("click", () => {

                        if (ul.style.display === "none") {
                            ul.style.display = "block";
                            titre.textContent = nomDossier + "▾ " ;

                        } 
                        
                        else {
                            ul.style.display = "none";
                            titre.textContent = nomDossier + "▸ " ;
                        }
                    });

                    dossiers[cheminActuel] = ul;
                    niveau = ul;
                }

                j++;
            }

            let liFichier = document.createElement("li");
            liFichier.textContent = fichier.name;
            liFichier.classList.add("fichierExplorateur");
            niveau.append(liFichier);
            liFichier.addEventListener("click", async () => {
                selectionnerFichier(liFichier);
                let contenu = await fichier.text();
                editeur.setValue(contenu, -1);

                let langage = ace.require("ace/ext/modelist").getModeForPath(fichier.name).mode;
                editeur.session.setMode(langage);
                Nom_fichier.textContent = fichier.name;

            });

        }

    });