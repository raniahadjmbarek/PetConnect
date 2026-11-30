
// Récupération des éléments HTML
const form = document.getElementById("adoption-form");

const animalSelect = document.getElementById("animal-choice");

const summary = document.getElementById("summary");
const summaryContent = document.getElementById("summary-content");

const confirmButton = document.getElementById("confirm-button");
const editButton = document.getElementById("edit-button");

const confirmation = document.getElementById("confirmation");
const confirmationMessage = document.getElementById("confirmation-message");


// 1. Remplir la liste des animaux disponibles
function chargerAnimaux() {

    const animauxDisponibles = animals.filter(
        animal => animal.statut === "Disponible"
    );

    animauxDisponibles.forEach(animal => {

        const option = document.createElement("option");

        option.value = animal.id;
        option.textContent = animal.nom + " - " + animal.espece;

        animalSelect.appendChild(option);

    });

}


// Charger les animaux au démarrage
chargerAnimaux();


// 2. Vérifier et afficher le résumé
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Vérification HTML des champs obligatoires
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const telephone = document.getElementById("phone").value.trim();

    if (!/^[0-9]{8}$/.test(telephone)) {
        alert("Le numéro de téléphone doit contenir 8 chiffres.");
        return;
    }

    const animalId = animalSelect.value;

    const animalChoisi = animals.find(
        animal => String(animal.id) === animalId
    );

    if (!animalChoisi || animalChoisi.statut !== "Disponible") {
        alert("Cet animal n'est plus disponible. Veuillez en choisir un autre.");
        return;
    }

    // Récupération des informations
    const demande = {
        nom: document.getElementById("fullname").value.trim(),
        email: document.getElementById("email").value.trim(),
        telephone: telephone,
        logement: document.getElementById("housing").value,
        jardin: document.getElementById("garden").value,
        autresAnimaux: document.getElementById("other-animals").value,
        experience: document.getElementById("experience").value,
        motivation: document.getElementById("motivation").value.trim(),
        animal: animalChoisi.nom,
        animalId: animalChoisi.id
    };

    // Afficher le résumé
    summaryContent.replaceChildren();

    const informations = [
        ["Nom complet", demande.nom],
        ["E-mail", demande.email],
        ["Téléphone", demande.telephone],
        ["Logement", demande.logement],
        ["Jardin", demande.jardin],
        ["Autres animaux", demande.autresAnimaux],
        ["Expérience", demande.experience],
        ["Animal choisi", demande.animal],
        ["Motivation", demande.motivation]
    ];

    informations.forEach(([titre, valeur]) => {

        const paragraphe = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = titre + " : ";
        paragraphe.appendChild(strong);
        paragraphe.appendChild(document.createTextNode(valeur));

        summaryContent.appendChild(paragraphe);

    });

    // Mémoriser temporairement les informations
    window.demandeEnCours = demande;

    form.hidden = true;
    summary.hidden = false;

});


// 3. Modifier les informations
editButton.addEventListener("click", function() {

    summary.hidden = true;
    form.hidden = false;

});


// 4. Confirmer et enregistrer la demande
confirmButton.addEventListener("click", function() {

    const demande = window.demandeEnCours;

    if (!demande) {
        alert("Veuillez remplir le formulaire.");
        return;
    }

    // Vérifier à nouveau la disponibilité
    const animalChoisi = animals.find(
        animal => String(animal.id) === String(demande.animalId)
    );

    if (!animalChoisi || animalChoisi.statut !== "Disponible") {
        alert("Cet animal n'est plus disponible.");
        summary.hidden = true;
        form.hidden = false;
        return;
    }

    // Récupérer les demandes déjà enregistrées
    let demandes = JSON.parse(
        localStorage.getItem("demandes") || "[]"
    );

    // Créer une référence
    const reference = "PC-" + Date.now();

    // Ajouter la demande
    const nouvelleDemande = {
        ...demande,
        reference: reference,
        date: new Date().toLocaleDateString("fr-FR"),
        statut: "En attente"
    };

    demandes.push(nouvelleDemande);

    // Enregistrer dans LocalStorage
    localStorage.setItem("demandes", JSON.stringify(demandes));

    // Afficher la confirmation
    summary.hidden = true;
    confirmation.hidden = false;

    confirmationMessage.textContent =
        "Votre demande pour " + demande.animal +
        " a été enregistrée. Votre référence est : " +
        reference + ". Votre demande est en attente de traitement.";

    window.demandeEnCours = null;

});
