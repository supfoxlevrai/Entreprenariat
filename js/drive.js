const tbody = document.querySelector("tbody");

tbody.addEventListener("click", (event)=>{

    if(event.target.closest("tbody tr") == null) return;

    let td = event.target.closest("tbody tr");

    Array.from(tbody.children).forEach((td) => {
        td.classList.remove("selectionnee");
    });

    td.classList.add("selectionnee");

})

const input = document.getElementById('telecharger');

input.addEventListener('change', (e) => {
    const fichier = e.target.files[0];
    if (!fichier) return;

    const nom = fichier.name;
    const tailleKo = (fichier.size / 1024).toFixed(2) + ' Ko';    
    const type = detecterTypeEtExtension(fichier);

    const d = new Date();
    const formatter = new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
    });

    const parts = formatter.formatToParts(d);
    const jour = parts.find(p => p.type === 'day').value;
    const mois = parts.find(p => p.type === 'month').value.replace('.', '').toUpperCase();
    const annee = parts.find(p => p.type === 'year').value;

    const date = `${jour} ${mois} ${annee}`;

    let tableau = [nom, type, tailleKo, date];
    addTR(tableau);
});

function addTR(tableau){
    
    let $tdNom = $('<td>'+tableau[0]+'</td>');
    let $tdType = $('<td>'+tableau[1]+'</td>');
    let $tdTaille = $('<td>'+tableau[2]+'</td>');
    let $tdDate = $('<td>'+tableau[3]+'</td>');
    let $tdPartage = $('<td>PartageTest</td>');
    
    //let $iconeFichier = $('<div></div>');

    let $trNvFichier = $('<tr></tr>');  


    $trNvFichier.append($tdNom, $tdType, $tdDate, $tdTaille, $tdDate, $tdPartage);

   $('tbody').append($trNvFichier);
}

const $btnSupprimer = $("#poubelle");
$btnSupprimer.on('click', ()=>{
    $(".selectionnee").remove();
})

const $input = $('input') 
//AJOUTER LE FILTRAGE...
$input.on('input', function(){
    let txt = $(this).val();

    if(txt.trim() == ""){
        Array.from(tbody.children).forEach((td) => {
            td.style.display = ''; 
        });
    }
    else{
       Array.from(tbody.children).forEach((td) => {
            td.style.display = 'hidden'; 
        });
    }
    
})


let logo = document.querySelector("#logo");
function decalage(URL) {
    logo.style.transform = "translateX(-250px)";

    setTimeout(function() {
        window.location = URL;
    }, 1000);
}



function detecterTypeEtExtension(fichier) {
  // Vérifie si le fichier possède bien un point pour l'extension
  const parties = fichier.name.split('.');
  const extension = parties.length > 1 ? parties.pop().toLowerCase() : '';

  if (!extension) {
    return 'Fichier sans extension';
  }

  const categoriesExtensions = {
    'Document': ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'odt', 'ods', 'txt', 'md'],
    'Image':    ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'heic', 'raw', 'psd', 'ai'],
    'Vidéo':    ['mp4', 'webm', 'mkv', 'avi', 'mov', 'flv'],
    'Audio':    ['mp3', 'wav', 'ogg', 'flac', 'aac'],
    'Archive':  ['zip', 'rar', '7z', 'tar', 'gz'],
    'Code':     ['json', 'csv', 'yml', 'yaml', 'ts', 'jsx', 'py', 'sql', 'html', 'css', 'js']
  };

  for (const [categorie, liste] of Object.entries(categoriesExtensions)) {
    const extTrouvee = liste.find(ext => ext === extension);
    if (extTrouvee) {
      return `${categorie} ${extTrouvee.toUpperCase()}`; // Ex: "Document docx", "Image png"
    }
  }

  // Repli par défaut si l'extension n'est dans aucune liste
  return `Fichier ${extension.toUpperCase()}`;
}