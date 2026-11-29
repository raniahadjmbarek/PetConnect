
// ======================================
// PAGE DETAILS - PETCONNECT
// ======================================


// 1. Récupérer l'identifiant depuis l'URL

const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id"));


// 2. Rechercher l'animal correspondant

const animal = animals.find(a => a.id === id);


// 3. Récupérer la zone HTML

const detailsContainer = document.getElementById("animal-details");


// 4. Vérifier si l'animal existe

if (!animal) {

    detailsContainer.innerHTML = `
        <h2>Animal introuvable</h2>
        <p>Veuillez retourner au catalogue.</p>
        <a href="animals.html">Voir les animaux</a>
    `;

} else {

    afficherDetails(animal);

}


// ======================================
// 5. AFFICHER LA FICHE DE L'ANIMAL
// ======================================

function afficherDetails(animal) {

    const favori = estFavori(animal.id);

    // Galerie de photos
    // Si plusieurs photos existent, les afficher.
    // Sinon, utiliser uniquement la photo principale.

    const photos = animal.images && animal.images.length > 0
        ? animal.images
        : [animal.image];


    detailsContainer.innerHTML = `

        <!-- Galerie -->

        <div class="animal-gallery">

            <img
                src="${photos[0]}"
                alt="${animal.nom}"
                class="main-image"
                id="main-image"
                onerror="this.alt='Photo indisponible'"
            >

            <div class="gallery-thumbnails">

                ${photos.map((photo, index) => `

                    <img
                        src="${photo}"
                        alt="Photo ${index + 1} de ${animal.nom}"
                        class="${index === 0 ? "active" : ""}"
                        data-photo="${photo}"
                        onerror="this.style.display='none'"
                    >

                `).join("")}

            </div>

        </div>


        <!-- Informations -->

        <div class="animal-information">

            <h1>${animal.nom}</h1>

            <span class="status ${
                animal.statut === "Disponible"
                ? "available"
                : "adopted"
            }">

                ${animal.statut}

            </span>

            <p><strong>Espèce :</strong> ${animal.espece}</p>

            <p><strong>Âge :</strong> ${animal.age} an(s)</p>

            <p><strong>Taille :</strong> ${animal.taille}</p>

            <p><strong>Sexe :</strong> ${animal.sexe}</p>

            <p><strong>Localisation :</strong> ${animal.localisation}</p>


            <h3>Son tempérament</h3>

            <p>${animal.temperament}</p>


            <h3>Ses besoins particuliers</h3>

            <p>${animal.besoins}</p>


            <div class="details-buttons">

                <button
                    class="favorite-detail"
                    id="favorite-button"
                >
                    ${favori ? "♥ Retirer des favoris" : "♡ Ajouter aux favoris"}
                </button>


                ${
                    animal.statut === "Disponible"

                    ? `
                        <a
                            href="adoption.html?id=${animal.id}"
                            class="adoption-button"
                        >
                            Demander l'adoption
                        </a>
                    `

                    : `
                        <button class="adoption-button" disabled>
                            Animal déjà adopté
                        </button>
                    `
                }

            </div>

        </div>

    `;


    // ==================================
    // 6. CHANGER LA PHOTO PRINCIPALE
    // ==================================

    const mainImage = document.getElementById("main-image");

    const thumbnails = document.querySelectorAll(
        ".gallery-thumbnails img"
    );

    thumbnails.forEach(photo => {

        photo.addEventListener("click", function() {

            mainImage.src = this.dataset.photo;

            thumbnails.forEach(img => {
                img.classList.remove("active");
            });

            this.classList.add("active");

        });

    });


    // ==================================
    // 7. GESTION DES FAVORIS
    // ==================================

    const favoriteButton = document.getElementById("favorite-button");

    favoriteButton.addEventListener("click", function() {

        const favoris = basculerFavori(animal.id);

        const estMaintenantFavori = favoris.includes(animal.id);

        favoriteButton.textContent = estMaintenantFavori
            ? "♥ Retirer des favoris"
            : "♡ Ajouter aux favoris";

    });

}
