
const zoneVedettes = document.getElementById("featured-animals");

// Sélectionner 4 animaux disponibles

const vedettes = animals
    .filter(animal => animal.statut === "Disponible")
    .slice(0, 4);

// Afficher les animaux

vedettes.forEach(animal => {

    zoneVedettes.innerHTML += `

        <div class="animal-card">

            <img src="${animal.image}" alt="${animal.nom}">

            <h3>${animal.nom}</h3>

            <p>${animal.espece} - ${animal.age} ans</p>

            <p>${animal.localisation}</p>

            <a href="details.html?id=${animal.id}">
                Découvrir
            </a>

        </div>

    `;

});
