function ajouterapprenant() {

    const champ = document.getElementById("nom");
    const nom = champ.value.trim();

    if (nom === "") {
        alert("Veuillez saisir un nom.");
        return;
    }

    const element = document.createElement("li");
    element.textContent = nom;

    // Créer un bouton de suppression
    const bouton = document.createElement("button");
    bouton.textContent = "Supprimer";

    bouton.onclick = function () {
        supprimerapprenant(bouton);
    };

    element.appendChild(bouton);

    document.getElementById("liste").appendChild(element);
    champ.value = "";
}

// Fonction de suppression
function supprimerapprenant(bouton) {
    bouton.parentElement.remove();
}
// Fonctionnalité de recherche en cours de développement
// Recherche d'un apprenant par son nom
// Commentaire inutile pour tester git revert