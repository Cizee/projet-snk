console.log("--- Simulateur de Combat ---");

// Création des deux combattants avec des Objets
let guerrier1 = {
    nom: "Eren Jäger",
    pv: 100,
    attaque: 20,
    precision: 0.7
};

let guerrier2 = {
    nom: "Titan Cuirassé",
    pv: 120,
    attaque: 15,
    precision: 0.6
};

// Fonction pour vérifier la précision avec Math.random()
function verifierPrecision(combattant) {
    let tirage = Math.random();
    if (tirage < combattant.precision) {
        return true;
    } else {
        return false;
    }
}

// Fonction pour attaquer l'adversaire
function attaquer(attaquant, defenseur) {
    console.log(attaquant.nom + " attaque " + defenseur.nom);

    if (verifierPrecision(attaquant) === true) {
        defenseur.pv = defenseur.pv - attaquant.attaque;
        console.log("Touché ! " + defenseur.nom + " perd " + attaquant.attaque + " PV. Il lui reste " + defenseur.pv + " PV.");
    } else {
        console.log("Raté ! " + attaquant.nom + " a manqué son attaque.");
    }
}

// Boucle du combat tant que les deux ont plus de 0 PV
while (guerrier1.pv > 0 && guerrier2.pv > 0) {
    attaquer(guerrier1, guerrier2);

    // On vérifie si le guerrier 2 est encore vivant avant qu'il attaque
    if (guerrier2.pv > 0) {
        attaquer(guerrier2, guerrier1);
    }
}

// Affichage du vainqueur à la fin du combat
console.log("--- Fin du Combat ---");

if (guerrier1.pv > 0) {
    console.log("Le vainqueur est " + guerrier1.nom + " !");
} else {
    console.log("Le vainqueur est " + guerrier2.nom + " !");
}