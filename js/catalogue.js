
// ======================================
// PAGE CATALOGUE - PETCONNECT
// ======================================

// Récupération des éléments HTML

const searchInput = document.getElementById("search");
const speciesFilter = document.getElementById("species");
const ageFilter = document.getElementById("age");
const sizeFilter = document.getElementById("size");
const availabilityFilter = document.getElementById("availability");
const sortFilter = document.getElementById("sort");

const animalsContainer = document.getElementById("animals-container");
const resultsCount = document.getElementById("results-count");
const noResults = document.getElementById("no-results");
const resetButton = document.getElementById("reset-filters");


// ======================================
// 1. AFFICHER LES ANIMAUX
// ======================================

function afficherAnimaux(liste) {

    animalsContainer.innerHTML = "";

    resultsCount.textContent =
        liste.length + " animal(aux) trouvé(s)";

    if (liste.length === 0) {

        noResults.hidden = false;
        return;

    }

    noResults.hidden = true;

    liste.forEach(animal => {

        const favori = estFavori(animal.id);

        const carte = document.createElement("div");

        carte.className = "animal-card";

        carte.innerHTML = `

            <img
                src="${animal.image}"
                alt="${animal.nom}"
                onerror="this.style.display='none'"
            >

            <h3>${animal.nom}</h3>

            <p>Espèce : ${animal.espece}</p>

            <p>Âge : ${animal.age} an(s)</p>

            <p>Taille : ${animal.taille}</p>

            <p>Localisation : ${animal.localisation}</p>

            <p>Sexe : ${animal.sexe}</p>

            <span class="status ${
                animal.statut === "Disponible"
                ? "available"
                : "adopted"
            }">

                ${animal.statut}

            </span>

            <br>

            <button
                class="favorite-btn"
                data-id="${animal.id}"
            >

                ${favori ? "♥ Retirer des favoris" : "♡ Ajouter aux favoris"}

            </button>

            <br>

            <a href="details.html?id=${animal.id}">
                Voir les détails
            </a>

        `;

        animalsContainer.appendChild(carte);

    });

}


// ======================================
// 2. FILTRER LES ANIMAUX
// ======================================

function filtrerAnimaux() {

    let resultat = [...animals];


    // Recherche par nom

    const recherche = searchInput.value.toLowerCase().trim();

    resultat = resultat.filter(animal =>
        animal.nom.toLowerCase().includes(recherche)
    );


    // Filtre par espèce

    if (speciesFilter.value !== "") {

        resultat = resultat.filter(animal =>
            animal.espece === speciesFilter.value
        );

    }


    // Filtre par âge

    if (ageFilter.value === "Jeune") {

        resultat = resultat.filter(animal =>
            animal.age <= 2
        );

    }

    else if (ageFilter.value === "Adulte") {

        resultat = resultat.filter(animal =>
            animal.age >= 3 && animal.age <= 6
        );

    }

    else if (ageFilter.value === "Senior") {

        resultat = resultat.filter(animal =>
            animal.age >= 7
        );

    }


    // Filtre par taille

    if (sizeFilter.value !== "") {

        resultat = resultat.filter(animal =>
            animal.taille === sizeFilter.value
        );

    }


    // Filtre par disponibilité

    if (availabilityFilter.value !== "") {

        resultat = resultat.filter(animal =>
            animal.statut === availabilityFilter.value
        );

    }


    // Tri par âge

    if (sortFilter.value === "asc") {

        resultat.sort((a, b) => a.age - b.age);

    }

    else if (sortFilter.value === "desc") {

        resultat.sort((a, b) => b.age - a.age);

    }


    // Affichage final

    afficherAnimaux(resultat);

}


// ======================================
// 3. GESTION DES FAVORIS
// ======================================

animalsContainer.addEventListener("click", function(event) {

    const bouton = event.target.closest(".favorite-btn");

    if (!bouton) return;

    const id = Number(bouton.dataset.id);

    basculerFavori(id);

    filtrerAnimaux();

});


// ======================================
// 4. ÉVÉNEMENTS DES FILTRES
// ======================================

searchInput.addEventListener("input", filtrerAnimaux);

speciesFilter.addEventListener("change", filtrerAnimaux);

ageFilter.addEventListener("change", filtrerAnimaux);

sizeFilter.addEventListener("change", filtrerAnimaux);

availabilityFilter.addEventListener("change", filtrerAnimaux);

sortFilter.addEventListener("change", filtrerAnimaux);


// ======================================
// 5. RÉINITIALISER LES FILTRES
// ======================================

resetButton.addEventListener("click", function() {

    searchInput.value = "";

    speciesFilter.value = "";

    ageFilter.value = "";

    sizeFilter.value = "";

    availabilityFilter.value = "";

    sortFilter.value = "";

    filtrerAnimaux();

});


// ======================================
// 6. AFFICHAGE INITIAL
// ======================================

afficherAnimaux(animals);
