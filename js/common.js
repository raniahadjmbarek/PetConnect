
// Récupérer les favoris
function obtenirFavoris() {

    return JSON.parse(localStorage.getItem("favoris") || "[]")
        .map(id => String(id));

}


// Vérifier si un animal est favori
function estFavori(id) {

    const favoris = obtenirFavoris();

    return favoris.includes(String(id));

}


// Ajouter ou retirer un favori
function basculerFavori(id) {

    let favoris = obtenirFavoris();

    id = String(id);

    if (favoris.includes(id)) {

        // Retirer l'animal
        favoris = favoris.filter(favori => favori !== id);

    } else {

        // Ajouter l'animal
        favoris.push(id);

    }

    localStorage.setItem("favoris", JSON.stringify(favoris));

    return favoris;

}
