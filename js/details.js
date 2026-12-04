
// 1. Récupérer l'identifiant depuis l'URL

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));


// 2. Rechercher l'animal correspondant

const animal = animals.find(a => Number(a.id) === id);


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


function afficherDetails(animal) {

    // Vérifier si l'animal est déjà dans les favoris

    const favori = estFavori(animal.id);


    // Galerie de photos

    const photos = animal.images && animal.images.length > 0
        ? animal.images
        : [animal.image];


    detailsContainer.innerHTML = `

        <!-- Galerie de photos -->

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


        <!-- Informations sur l'animal -->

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

            <p>${animal.temperament || animal.description || "Information non renseignée."}</p>


            <h3>Ses besoins particuliers</h3>

            <p>${animal.besoins || "Information non renseignée."}</p>


            <!-- Boutons -->

            <div class="details-buttons">

                <button
                    type="button"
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
                        <button
                            class="adoption-button"
                            type="button"
                            disabled
                        >
                            Animal déjà adopté
                        </button>
                    `
                }

            </div>

        </div>

    `;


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

    const favoriteButton = document.getElementById("favorite-button");


    favoriteButton.addEventListener("click", function() {

        // Ajouter ou retirer l'animal des favoris

        const favoris = basculerFavori(animal.id);


        // Vérifier si l'animal est maintenant dans les favoris

        const estMaintenantFavori = favoris.some(
            idFavori => String(idFavori) === String(animal.id)
        );


        // Mettre à jour le texte du bouton

        favoriteButton.textContent = estMaintenantFavori
            ? "♥ Retirer des favoris"
            : "♡ Ajouter aux favoris";

    });

}
