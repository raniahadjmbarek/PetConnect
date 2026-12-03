
const animals = [
    {
        id: 1,
        nom: "Max",
        espece: "Chien",
        age: 2,
        taille: "Moyenne",
        localisation: "Sousse",
        sexe: "Mâle",
        statut: "Disponible",
        image: "images/dogs/max.webp",
        temperament: "Joueur et affectueux",
        besoins: "Promenades quotidiennes"
    },

    {
        id: 2,
        nom: "Luna",
        espece: "Chat",
        age: 1,
        taille: "Petite",
        localisation: "Monastir",
        sexe: "Femelle",
        statut: "Disponible",
        image: "images/cats/luna.jpeg",
        temperament: "Calme et sociable",
        besoins: "Environnement calme"
    },

    {
        id: 3,
        nom: "Rocky",
        espece: "Chien",
        age: 4,
        taille: "Grande",
        localisation: "Sousse",
        sexe: "Mâle",
        statut: "Adopté",
        image: "images/dogs/rocky.jpeg",
        temperament: "Protecteur et gentil",
        besoins: "Activité physique régulière"
    },

    {
        id: 4,
        nom: "Bella",
        espece: "Chien",
        age: 3,
        taille: "Petite",
        localisation: "Tunis",
        sexe: "Femelle",
        statut: "Disponible",
        image: "images/dogs/bella.avif",
        temperament: "Douce et sociable",
        besoins: "Attention et affection"
    },

    {
        id: 5,
        nom: "Milo",
        espece: "Chat",
        age: 2,
        taille: "Petite",
        localisation: "Sousse",
        sexe: "Mâle",
        statut: "Disponible",
        image: "images/cats/milo.jpeg",
        temperament: "Curieux et joueur",
        besoins: "Jeux quotidiens"
    },

    {
        id: 6,
        nom: "Nala",
        espece: "Chat",
        age: 5,
        taille: "Moyenne",
        localisation: "Monastir",
        sexe: "Femelle",
        statut: "Adopté",
        image: "images/cats/nala.jpeg",
        temperament: "Calme et indépendante",
        besoins: "Endroit tranquille"
    },

    {
        id: 7,
        nom: "Charlie",
        espece: "Chien",
        age: 1,
        taille: "Petite",
        localisation: "Mahdia",
        sexe: "Mâle",
        statut: "Disponible",
        image: "images/dogs/charlie.jpeg",
        temperament: "Énergique et gentil",
        besoins: "Jeux et promenades"
    },

    {
        id: 8,
        nom: "Simba",
        espece: "Chat",
        age: 3,
        taille: "Moyenne",
        localisation: "Tunis",
        sexe: "Mâle",
        statut: "Disponible",
        image: "images/cats/simba.jpeg",
        temperament: "Affectueux",
        besoins: "Présence et attention"
    },

    {
        id: 9,
        nom: "Daisy",
        espece: "Chien",
        age: 6,
        taille: "Moyenne",
        localisation: "Sousse",
        sexe: "Femelle",
        statut: "Disponible",
        image: "images/dogs/daisy.jpeg",
        temperament: "Gentille et calme",
        besoins: "Promenades régulières"
    },

    {
        id: 10,
        nom: "Coco",
        espece: "Lapin",
        age: 1,
        taille: "Petite",
        localisation: "Monastir",
        sexe: "Mâle",
        statut: "Disponible",
        image: "images/others/others1.jpg",
        temperament: "Doux et sociable",
        besoins: "Espace sécurisé"
    },

    {
        id: 11,
        nom: "Oscar",
        espece: "Chien",
        age: 7,
        taille: "Grande",
        localisation: "Mahdia",
        sexe: "Mâle",
        statut: "Adopté",
        image: "images/dogs/oscar.avif",
        temperament: "Calme et fidèle",
        besoins: "Environnement adapté"
    },

    {
        id: 12,
        nom: "Mimi",
        espece: "Chat",
        age: 2,
        taille: "Petite",
        localisation: "Tunis",
        sexe: "Femelle",
        statut: "Disponible",
        image: "images/cats/mimi.jpeg",
        temperament: "Joueuse et affectueuse",
        besoins: "Jeux et repos"
    }
];


// Récupérer les animaux ajoutés par l'utilisateur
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


// Ajouter les animaux personnalisés au catalogue
animauxPersonnalises.forEach(function(animal) {

    const existeDeja = animals.some(
        a => String(a.id) === String(animal.id)
    );

    if (!existeDeja) {
        animals.push(animal);
    }

});


