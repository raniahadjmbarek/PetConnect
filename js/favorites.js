
// Récupération des éléments HTML
const favoritesContainer = document.getElementById("favorites-container");

const favoritesCount = document.getElementById("favorites-count");

const emptyFavorites = document.getElementById("empty-favorites");


// Fonction pour afficher les favoris
function afficherFavoris() {

    // Récupérer les identifiants des favoris
    const favoris = obtenirFavoris();

    // Trouver les animaux correspondants
    const animauxFavoris = animals.filter(animal =>
        favoris.some(id => String(id) === String(animal.id))
    );

    // Vider l'ancien contenu
    favoritesContainer.innerHTML = "";

    // Mettre à jour le nombre de favoris
    favoritesCount.textContent =
        animauxFavoris.length + " animal(s)";

    // Vérifier si la liste est vide
    if (animauxFavoris.length === 0) {

        emptyFavorites.hidden = false;
        favoritesContainer.hidden = true;

        return;
    }

    emptyFavorites.hidden = true;
    favoritesContainer.hidden = false;


    // Afficher chaque animal favori
    animauxFavoris.forEach(animal => {

        const card = document.createElement("article");

        card.className = "animal-card";

        card.innerHTML = `
            <img src="${animal.image}"
                 alt="${animal.nom}"
                 class="animal-image">

            <div class="animal-card-content">

                <h3>${animal.nom}</h3>

                <p><strong>Espèce :</strong> ${animal.espece}</p>

                <p><strong>Âge :</strong> ${animal.age}</p>

                <p><strong>Taille :</strong> ${animal.taille}</p>

                <p><strong>Localisation :</strong> ${animal.localisation}</p>

                <p><strong>Sexe :</strong> ${animal.sexe}</p>

                <p><strong>Statut :</strong> ${animal.statut}</p>

                <div class="favorite-actions">

                    <a href="details.html?id=${animal.id}"
                       class="btn-primary">
                       Voir détails
                    </a>

                    <button
                        type="button"
                        class="remove-favorite"
                        data-id="${animal.id}">
                        Retirer ❤️
                    </button>

                </div>

            </div>
        `;

        favoritesContainer.appendChild(card);

    });

}


// Supprimer un animal des favoris
favoritesContainer.addEventListener("click", function(event) {

    const button = event.target.closest(".remove-favorite");

    if (!button) {
        return;
    }

    const animalId = button.dataset.id;

    basculerFavori(animalId);

    afficherFavoris();

});


// Afficher les favoris au chargement de la page
afficherFavoris();
