
// Récupérer les favoris depuis LocalStorage

function obtenirFavoris() {
    return JSON.parse(localStorage.getItem("favoris")) || [];
}

// Ajouter ou retirer un animal des favoris

function basculerFavori(id) {

    let favoris = obtenirFavoris();

    if (favoris.includes(id)) {

        favoris = favoris.filter(favori => favori !== id);

    } else {

        favoris.push(id);

    }

    localStorage.setItem("favoris", JSON.stringify(favoris));

    return favoris;
}

// Vérifier si un animal est favori

function estFavori(id) {

    const favoris = obtenirFavoris();

    return favoris.includes(id);
}
