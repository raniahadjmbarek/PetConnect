
// Récupération des éléments HTML
const showFormButton = document.getElementById("show-add-form");

const formContainer = document.getElementById(
    "add-animal-form-container"
);

const addAnimalForm = document.getElementById("add-animal-form");

const cancelButton = document.getElementById("cancel-add-animal");

const photoInput = document.getElementById("animal-photo");

const photoPreview = document.getElementById("photo-preview");


// 1. Afficher ou cacher le formulaire
showFormButton.addEventListener("click", function() {

    formContainer.hidden = !formContainer.hidden;

});


// 2. Prévisualiser la photo sélectionnée
photoInput.addEventListener("change", function() {

    const fichier = photoInput.files[0];

    if (!fichier) {
        photoPreview.hidden = true;
        return;
    }

    if (!fichier.type.startsWith("image/")) {
        alert("Veuillez sélectionner une image.");
        photoInput.value = "";
        photoPreview.hidden = true;
        return;
    }

    if (fichier.size > 1024 * 1024) {
        alert("La photo ne doit pas dépasser 1 Mo.");
        photoInput.value = "";
        photoPreview.hidden = true;
        return;
    }

    const lecteur = new FileReader();

    lecteur.onload = function(event) {

        photoPreview.src = event.target.result;
        photoPreview.hidden = false;

    };

    lecteur.readAsDataURL(fichier);

});


// 3. Annuler l'ajout
cancelButton.addEventListener("click", function() {

    addAnimalForm.reset();

    photoPreview.hidden = true;

    formContainer.hidden = true;

});


// 4. Enregistrer un nouvel animal
addAnimalForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fichier = photoInput.files[0];

    if (!fichier) {
        alert("Veuillez choisir une photo.");
        return;
    }

    if (fichier.size > 1024 * 1024) {
        alert("La photo ne doit pas dépasser 1 Mo.");
        return;
    }

    // Lire la photo
    const lecteur = new FileReader();

    lecteur.onload = function(evenement) {

        // Créer l'objet animal
        const nouvelAnimal = {

            id: Date.now(),

            nom: document.getElementById("animal-name")
                .value.trim(),

            espece: document.getElementById("animal-species")
                .value,

            age: Number(document.getElementById("animal-age").value),

            taille: document.getElementById("animal-size")
                .value,

            localisation: document.getElementById("animal-location")
                .value.trim(),

            sexe: document.getElementById("animal-sex")
                .value,

            statut: document.getElementById("animal-status")
                .value,

            description: document.getElementById("animal-description")
                .value.trim(),

            image: evenement.target.result

        };


        // Récupérer les animaux personnalisés
        let animauxPersonnalises = [];

        try {

            animauxPersonnalises = JSON.parse(
                localStorage.getItem("animauxPersonnalises") || "[]"
            );

            if (!Array.isArray(animauxPersonnalises)) {
                animauxPersonnalises = [];
            }

        } catch (error) {

            animauxPersonnalises = [];

        }


        // Ajouter le nouvel animal
        animauxPersonnalises.push(nouvelAnimal);


        // Enregistrer dans LocalStorage
        try {

            localStorage.setItem(
                "animauxPersonnalises",
                JSON.stringify(animauxPersonnalises)
            );

            alert("Animal ajouté avec succès ! 🐾");

            // Actualiser le catalogue
            window.location.reload();

        } catch (error) {

            alert(
                "Impossible d'enregistrer cet animal. " +
                "Le stockage du navigateur est peut-être plein."
            );

        }

    };

    lecteur.readAsDataURL(fichier);

});
