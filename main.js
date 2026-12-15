//1. DARK MODE / LIGHT MODE ---
let btnTheme = document.getElementById("btn-theme");
let sections = document.querySelectorAll(".section");
let cartes = document.querySelectorAll(".bloc-carte");

btnTheme.addEventListener("click", function() {
    // On ajoute ou enlève la classe light-mode sur le body
    document.body.classList.toggle("light-mode");

    // On utilise forEach pour modifier toutes les sections
    sections.forEach(function(section) {
        section.classList.toggle("light-mode");
    });

    // On utilise forEach pour modifier toutes les cartes
    cartes.forEach(function(carte) {
        carte.classList.toggle("light-mode");
    });

    // On change le texte du bouton selon le mode
    if (document.body.classList.contains("light-mode") === true) {
        btnTheme.innerHTML = "Mode Sombre";
    } else {
        btnTheme.innerHTML = "Mode Clair";
    }
});


//2. LES TABS (ONGLETS)
function changerTab(numero) {
    let boutons = document.querySelectorAll(".tab-btn");
    let contenus = document.querySelectorAll(".tab-contenu");

    // On enlève la classe active partout
    boutons.forEach(function(bouton) {
        bouton.classList.remove("active");
    });

    contenus.forEach(function(contenu) {
        contenu.classList.remove("active");
    });

    // On ajoute la classe active sur l'onglet cliqué
    boutons[numero].classList.add("active");
    contenus[numero].classList.add("active");
}


//3. LE FORMULAIRE (RÉUTILISATION DES DONNÉES)
let btnValider = document.getElementById("btn-valider");

btnValider.addEventListener("click", function() {
    // On récupère ce que l'utilisateur a écrit dans les champs
    let prenom = document.getElementById("input-prenom").value;
    let age = document.getElementById("input-age").value;
    let division = document.getElementById("select-division").value;
    let message = document.getElementById("message-recrue");

    // On vérifie les données et on affiche le résultat sur la page
    if (prenom === "" || age === "") {
        message.innerHTML = "Merci de remplir ton prénom et ton âge.";
    } else if (age < 15) {
        message.innerHTML = "Désolé " + prenom + ", à " + age + " ans tu es trop jeune pour entrer dans l'armée.";
    } else {
        message.innerHTML = "Bienvenue " + prenom + " (" + age + " ans) ! Tu rejoins la division : " + division + ".";
    }
});