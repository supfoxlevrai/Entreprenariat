const titre = document.getElementById('titre');

titre.addEventListener('click', (event) => {
    // Vérifie si le clic a eu lieu dans les premiers 18 % à gauche (la lettre V)
    if (event.offsetX <= titre.offsetWidth * 0.18 && !titre.classList.contains('easter-egg-v')) {
        titre.classList.add('easter-egg-v');
    }
});

titre.addEventListener('animationend', () => {
    titre.classList.remove('easter-egg-v');
});