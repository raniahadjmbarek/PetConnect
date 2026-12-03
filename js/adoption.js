
// Récupération des éléments HTML
const form = document.getElementById("adoption-form");
const animalSelect = document.getElementById("animal-choice");

const summary = document.getElementById("summary");
const summaryContent = document.getElementById("summary-content");

const confirmButton = document.getElementById("confirm-button");
const editButton = document.getElementById("edit-button");

const confirmation = document.getElementById("confirmation");
const confirmationMessage = document.getElementById("confirmation-message");
const requestDetails = document.getElementById("request-details");
const newAdoptionButton = document.getElementById("new-adoption");

let demandeEnCours = null;


// Récupérer les demandes enregistrées
function obtenirDemandes() {
    try {
        const demandes = JSON.parse(
            localStorage.getItem("demandes") || "[]"
        );

        return Array.isArray(demandes) ? demandes : [];

    } catch (error) {
        return [];
    }
}


// Charger les animaux disponibles
function chargerAnimaux() {

    animalSelect.innerHTML =
        '<option value="">Choisir un animal</option>';

    animals
        .filter(animal => animal.statut === "Disponible")
        .forEach(animal => {

            const option = document.createElement("option");

            option.value = animal.id;
            option.textContent = animal.nom + " - " + animal.espece;

            animalSelect.appendChild(option);
        });
}


// Afficher les informations d'une demande
function afficherDemande(demande) {

    form.hidden = true;
    summary.hidden = true;
    confirmation.hidden = false;

    confirmationMessage.textContent =
        "Votre demande a bien été enregistrée. Voici son suivi :";

    requestDetails.innerHTML = "";

    const informations = [
        ["Référence", demande.reference],
        ["Nom", demande.nom],
        ["E-mail", demande.email],
        ["Animal choisi", demande.animal],
        ["Date de la demande", demande.date],
        ["État de la demande", demande.statut]
    ];

    informations.forEach(([titre, valeur]) => {

        const p = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = titre + " : ";

        p.appendChild(strong);
        p.appendChild(document.createTextNode(valeur || ""));

        requestDetails.appendChild(p);
    });
}


// Remplir la liste des animaux
chargerAnimaux();


// Au chargement : retrouver la dernière demande
const demandesExistantes = obtenirDemandes();

if (demandesExistantes.length > 0) {

    const derniereDemande =
        demandesExistantes[demandesExistantes.length - 1];

    afficherDemande(derniereDemande);

}


// Vérifier le formulaire et afficher le résumé
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const telephone =
        document.getElementById("phone").value.trim();

    if (!/^[0-9]{8}$/.test(telephone)) {
        alert("Le téléphone doit contenir exactement 8 chiffres.");
        return;
    }

    const animalId = animalSelect.value;

    const animalChoisi = animals.find(
        animal => String(animal.id) === animalId
    );

    if (!animalChoisi || animalChoisi.statut !== "Disponible") {
        alert("Veuillez choisir un animal disponible.");
        return;
    }

    demandeEnCours = {

        nom: document.getElementById("fullname").value.trim(),

        email: document.getElementById("email").value.trim(),

        telephone: telephone,

        logement: document.getElementById("housing").value,

        jardin: document.getElementById("garden").value,

        autresAnimaux:
            document.getElementById("other-animals").value,

        experience:
            document.getElementById("experience").value,

        motivation:
            document.getElementById("motivation").value.trim(),

        animal: animalChoisi.nom,

        animalId: animalChoisi.id

    };

    // Afficher le résumé
    summaryContent.replaceChildren();

    const informations = [
        ["Nom", demandeEnCours.nom],
        ["E-mail", demandeEnCours.email],
        ["Téléphone", demandeEnCours.telephone],
        ["Logement", demandeEnCours.logement],
        ["Jardin", demandeEnCours.jardin],
        ["Autres animaux", demandeEnCours.autresAnimaux],
        ["Expérience", demandeEnCours.experience],
        ["Animal", demandeEnCours.animal],
        ["Motivation", demandeEnCours.motivation]
    ];

    informations.forEach(([titre, valeur]) => {

        const p = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = titre + " : ";

        p.appendChild(strong);
        p.appendChild(document.createTextNode(valeur));

        summaryContent.appendChild(p);
    });

    form.hidden = true;
    summary.hidden = false;

});


// Modifier la demande avant confirmation
editButton.addEventListener("click", function() {

    summary.hidden = true;
    form.hidden = false;

});


// Confirmer et enregistrer la demande
confirmButton.addEventListener("click", function() {

    if (!demandeEnCours) {
        alert("Aucune demande à confirmer.");
        return;
    }

    const animalChoisi = animals.find(
        animal => String(animal.id) ===
                  String(demandeEnCours.animalId)
    );

    if (!animalChoisi || animalChoisi.statut !== "Disponible") {
        alert("Cet animal n'est plus disponible.");
        return;
    }

    const demandes = obtenirDemandes();

    const nouvelleDemande = {

        ...demandeEnCours,

        reference: "PC-" + Date.now(),

        date: new Date().toLocaleDateString("fr-FR"),

        statut: "En cours d'étude"

    };

    demandes.push(nouvelleDemande);

    localStorage.setItem("demandes", JSON.stringify(demandes));

    demandeEnCours = null;

    // Afficher la demande enregistrée
    afficherDemande(nouvelleDemande);

});


// Créer une nouvelle demande
newAdoptionButton.addEventListener("click", function() {

    form.reset();

    demandeEnCours = null;

    confirmation.hidden = true;
    summary.hidden = true;
    form.hidden = false;

    chargerAnimaux();

});
