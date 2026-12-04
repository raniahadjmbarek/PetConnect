# PetConnect 🐾

**Plateforme web d'adoption d'animaux** : parcourir des animaux, les rechercher selon plusieurs critères, enregistrer ses favoris et préparer une demande d'adoption simulée.

Projet universitaire (**Sujet 03**, Polytechnique Sousse, année universitaire 2026–2027) réalisé en **HTML5, CSS3 et JavaScript**, sans backend. **Toutes les données sont fictives.**
travail par binome : rania hadjmbarek et rahma mabrouk

---

## Table des matières

1. [À propos du projet](#à-propos-du-projet)
2. [Pourquoi ce projet est utile](#pourquoi-ce-projet-est-utile)
3. [Fonctionnalités principales](#fonctionnalités-principales)
4. [Technologies utilisées](#technologies-utilisées)
5. [Design et responsive](#design-et-responsive)
6. [Démarrage rapide](#démarrage-rapide)
7. [Structure du projet](#structure-du-projet)
8. [Validation des formulaires](#validation-des-formulaires)
9. [Persistance locale](#persistance-locale)
10. [Données fictives et limites](#données-fictives-et-limites)
11. [Obtenir de l'aide](#obtenir-de-laide)
12. [Auteurs et contributions](#auteurs-et-contributions)
13. [Licence](#licence)

---

## À propos du projet

PetConnect est le site d'une association fictive de protection animale. Il permet à un visiteur de :

- découvrir les animaux à adopter et leurs caractéristiques ;
- trouver un compagnon grâce à la recherche, aux filtres et au tri ;
- conserver une liste de favoris ;
- remplir une demande d'adoption (simulée) ;
- contacter l'association et consulter une FAQ.

L'ensemble fonctionne **côté client** : il n'utilise ni serveur, ni API, ni authentification réelle, ni paiement.

**Pages du site**

| Page | Fichier | Rôle |
|---|---|---|
| Accueil | `index.html` | Présentation de l'association, bannière, animaux à la une, étapes de l'adoption |
| Animaux | `animals.html` | Catalogue avec recherche, filtres, tri, favoris et ajout d'un animal |
| Fiche animal | `details.html` | Profil détaillé d'un animal et accès à la demande d'adoption |
| Adoption | `adoption.html` | Formulaire de demande d'adoption en cinq sections |
| Favoris | `favorites.html` | Liste des animaux mis en favoris |
| Contact | `contact.html` | Coordonnées fictives, formulaire de contact et FAQ |

Toutes les pages partagent le même en-tête de navigation (Accueil, Animaux, Adoption, Favoris, Contact) et un pied de page.

---

## Pourquoi ce projet est utile

- **Sensibiliser** à l'adoption responsable et présenter les étapes à suivre.
- **Faciliter la recherche** d'un animal grâce à des filtres combinables adaptés (espèce, âge, taille, disponibilité).
- **Illustrer des compétences web** : structure HTML sémantique, mise en page responsive, programmation événementielle, manipulation du DOM, validation de formulaires et stockage local, le tout sans framework.
- **Servir de démonstrateur** : le site fonctionne hors connexion, sans installation, avec un jeu de données fictives prêt à l'emploi.

---

## Fonctionnalités principales

### Page d'accueil
- Bannière avec le bouton **« Rencontrer les animaux »** (vers le catalogue) et un lien d'ancrage **« Comment adopter ? »**.
- Section **« Nos pensionnaires à la une »** générée dynamiquement par `js/home.js` : les 4 premiers animaux dont le statut est « Disponible ».
- Présentation des trois étapes de l'adoption : Choisir, Demander, Accueillir.

### Catalogue des animaux (`animals.html`)
- **12 fiches fictives** (chiens, chats, lapin) : nom, espèce, âge, taille, localisation, sexe, statut et photo.
- **Recherche en direct** par nom (mise à jour à chaque saisie).
- **Filtres combinables** :
  - espèce : Chien, Chat, Lapin ;
  - âge : Jeune (0 à 2 ans), Adulte (3 à 6 ans), Senior (7 ans et plus) ;
  - taille : Petite, Moyenne, Grande ;
  - disponibilité : Disponible, Adopté.
- **Tri par âge** (du plus jeune au plus âgé, ou l'inverse).
- Bouton **« Réinitialiser les filtres »**, compteur de résultats et message lorsqu'aucun animal ne correspond.
- Badge de statut (« Disponible » / « Adopté ») sur chaque carte.
- Bouton **favoris** (ajout / retrait) et lien **« Voir les détails »** sur chaque carte.
- **Ajout d'un animal** : le bouton « + Ajouter un animal » affiche un formulaire (photo, nom, espèce, âge, taille, localisation, sexe, statut, description). L'animal ajouté est conservé dans le navigateur et apparaît dans le catalogue.

### Fiche d'un animal (`details.html`)
- L'animal est identifié par le paramètre `id` de l'URL (ex. `details.html?id=3`) ; un message « Animal introuvable » s'affiche si l'identifiant est inconnu.
- Caractéristiques (espèce, âge, taille, sexe, localisation), **tempérament** et **besoins particuliers**.
- **Galerie de photos** : image principale et miniatures cliquables. Le mécanisme utilise la propriété `images` d'un animal lorsqu'elle existe, sinon sa photo unique (`image`).
- Bouton **favoris** dont le libellé se met à jour.
- Bouton **« Demander l'adoption »** (lien vers `adoption.html?id=…`) pour un animal disponible ; pour un animal adopté, le bouton est désactivé et indique **« Animal déjà adopté »**.
- Section expliquant la procédure d'adoption en trois étapes.

### Demande d'adoption (`adoption.html`)
Formulaire organisé en cinq sections :
1. **Informations personnelles** : nom et prénom, e-mail, téléphone.
2. **Logement** : type de logement, jardin, présence d'autres animaux.
3. **Expérience** : animal déjà possédé, motivation.
4. **Choix de l'animal** : liste déroulante alimentée par JavaScript à partir des données des animaux.
5. **Engagement** : case à cocher d'engagement de l'adoptant.

La page contient également une zone de **récapitulatif** (« Vérifier ma demande », puis « Confirmer ma demande » ou « Modifier mes informations ») et une zone de **confirmation** affichant les détails de la demande.

<!-- À COMPLÉTER après relecture de js/adoption.js : fonctionnement exact du récapitulatif, de la référence de demande et de l'enregistrement local. -->

### Favoris (`favorites.html`)
- Liste des animaux favoris sous forme de cartes (avec lien vers la fiche).
- Compteur du nombre de favoris.
- Bouton **« Retirer »** sur chaque carte, avec mise à jour immédiate de la liste.
- Message d'état vide avec lien vers le catalogue lorsqu'il n'y a aucun favori.

### Contact (`contact.html`)
- Coordonnées fictives (adresse, e-mail `contact@petconnect.example`, téléphone fictif).
- Formulaire de contact avec message de confirmation et **référence du message**.
- **FAQ en accordéon** (4 questions) : un seul panneau ouvert à la fois, état géré par l'attribut `aria-expanded`.

---

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| **HTML5** | Structure sémantique (`header`, `nav`, `main`, `section`, `article`, `footer`), formulaires et attributs de validation (`required`, `pattern`, `type="email"`) |
| **CSS3** | Feuille de style unique `css/style.css` : Grid, Flexbox, media queries, transitions |
| **JavaScript (vanilla)** | DOM, événements, `URLSearchParams`, `FileReader`, `localStorage`, `JSON` |

Aucun framework, aucune bibliothèque externe et aucune étape de compilation ne sont utilisés.

---

## Design et responsive

- Feuille de style unique `css/style.css`, organisée par blocs : composants communs, puis une section par page.
- Mise en page avec **CSS Grid** (grilles de cartes, filtres, fiche animal, étapes, cartes de contact) et **Flexbox** (en-tête, navigation, groupes de boutons, questions de la FAQ).
- Design **responsive** : balise `viewport` dans chaque page et media queries à **900 px, 768 px, 600 px et 480 px**. Les grilles de cartes passent de 3 à 2 puis 1 colonne ; la fiche animal, les étapes et les cartes de contact passent en une colonne ; l'en-tête se réorganise verticalement sur petit écran.
- Accueil : grille adaptative (`auto-fit` / `minmax`) et titre fluide avec `clamp()`.
- Palette chaleureuse (beige, orange et brun), avec des accents verts dans les formulaires et les pages Favoris et Contact.
- États **hover** et **focus** sur les liens, boutons, cartes et champs de formulaire ; badges colorés pour les statuts « Disponible » et « Adopté ».
- Images de cartes ajustées avec `object-fit: cover`.

---

## Démarrage rapide

### Prérequis

Un navigateur web récent (Chrome, Edge, Firefox, Safari). Aucun serveur, aucun outil de compilation et aucune dépendance à installer.

### Installation

1. Récupérer le dossier du projet (téléchargement ou copie) en **conservant l'arborescence** décrite ci-dessous.
2. Vérifier que les dossiers `css/`, `js/` et `images/` se trouvent au même niveau que les fichiers `.html`.

### Lancement

1. Ouvrir le fichier **`index.html`** dans le navigateur (double-clic, ou clic droit › Ouvrir avec…).
2. Naviguer avec le menu : les pages sont reliées entre elles par des liens relatifs.

### À savoir

- Les données (favoris, animaux ajoutés, messages) sont enregistrées dans le navigateur utilisé ; elles ne sont pas partagées entre navigateurs ni entre appareils.
- `details.html` attend un paramètre `id` : on y accède depuis le catalogue, l'accueil ou les favoris.

---

## Structure du projet

```text
.
├── index.html          # Page d'accueil
├── animals.html        # Catalogue des animaux
├── details.html        # Fiche détaillée d'un animal
├── adoption.html       # Formulaire de demande d'adoption
├── favorites.html      # Liste des favoris
├── contact.html        # Contact et FAQ
├── README.md           # Documentation du projet
├── css/
│   └── style.css       # Feuille de style commune à toutes les pages
├── images/             # Photos des animaux (sous-dossiers dogs/, cats/, others/)
└── js/
    ├── animals.js      # Données : tableau `animals` + fusion des animaux ajoutés
    ├── common.js       # Fonctions partagées de gestion des favoris
    ├── home.js         # Accueil : animaux à la une
    ├── catalogue.js    # Catalogue : affichage, recherche, filtres, tri, favoris
    ├── add-animal.js   # Catalogue : formulaire d'ajout d'un animal
    ├── details.js      # Fiche animal : affichage, galerie, favoris, bouton d'adoption
    ├── adoption.js     # Formulaire de demande d'adoption
    ├── favorites.js    # Page des favoris
    └── contact.js      # Formulaire de contact et FAQ
```

**Scripts chargés par page**

| Page | Scripts |
|---|---|
| `index.html` | `animals.js`, `common.js`, `home.js` |
| `animals.html` | `animals.js`, `common.js`, `add-animal.js`, `catalogue.js` |
| `details.html` | `animals.js`, `common.js`, `details.js` |
| `adoption.html` | `animals.js`, `adoption.js` |
| `favorites.html` | `animals.js`, `common.js`, `favorites.js` |
| `contact.html` | `contact.js` |

`animals.js` doit toujours être chargé avant les scripts qui utilisent le tableau `animals`, et `common.js` avant ceux qui utilisent les fonctions de favoris.

**Modèle de données d'un animal** (objet du tableau `animals`) :

```js
{
  id: 1,
  nom: "Max",
  espece: "Chien",
  age: 2,
  taille: "Moyenne",
  localisation: "Sousse",
  sexe: "Mâle",
  statut: "Disponible",          // ou "Adopté"
  image: "images/dogs/max.webp",
  temperament: "Joueur et affectueux",
  besoins: "Promenades quotidiennes"
}
```

---

## Validation des formulaires

La validation se fait **côté client uniquement**.

### Formulaire de contact (`contact.html` / `contact.js`)
- Attributs HTML : tous les champs sont obligatoires (`required`) et l'e-mail utilise `type="email"` ; la validation native du navigateur est déclenchée via `checkValidity()` / `reportValidity()`.
- Contrôles JavaScript (avec message d'alerte) :
  - nom : au moins **3 caractères** ;
  - sujet : au moins **3 caractères** ;
  - message : au moins **10 caractères**.
- Les valeurs sont nettoyées avec `trim()` avant contrôle.
- En cas de succès, le formulaire est masqué et un message de confirmation affiche le nom saisi et une **référence** de la forme `MSG-<horodatage>`.

### Formulaire d'ajout d'un animal (`animals.html` / `add-animal.js`)
- Attributs HTML : champs obligatoires (`required`) pour la photo, le nom, l'espèce, l'âge, la taille, la localisation, le sexe et le statut ; l'âge est un champ numérique limité de 0 à 30 (`min` / `max`) ; la description est facultative.
- Contrôles JavaScript sur la photo :
  - le fichier doit être une **image** ;
  - sa taille ne doit pas dépasser **1 Mo**.
- Un aperçu de la photo est affiché après sélection.

### Formulaire d'adoption (`adoption.html`)
Les contrôles définis dans le HTML sont :
- tous les champs marqués d'un `*` sont obligatoires (`required`), y compris les listes déroulantes, la motivation et la case d'engagement ;
- e-mail : `type="email"` ;
- téléphone : `type="tel"`, **8 chiffres** exactement (`pattern="[0-9]{8}"`, `maxlength="8"`).

<!-- À COMPLÉTER après relecture de js/adoption.js : éventuels contrôles JavaScript supplémentaires et messages d'erreur. -->

---

## Persistance locale

Le projet utilise **`localStorage`** (aucun backend). Clés employées :

| Clé | Fichier(s) | Contenu |
|---|---|---|
| `favoris` | `common.js` | Tableau JSON des identifiants des animaux favoris (stockés sous forme de chaînes) |
| `animauxPersonnalises` | `add-animal.js`, `animals.js` | Tableau JSON des animaux ajoutés par l'utilisateur ; la photo est conservée sous forme d'URL de données (base64), d'où la limite de 1 Mo par image |
| `contacts` | `contact.js` | Tableau JSON des messages du formulaire de contact (id, nom, e-mail, sujet, message, date) |

Fonctionnement :
- **Favoris** : `obtenirFavoris()`, `estFavori(id)` et `basculerFavori(id)` (dans `common.js`) lisent et écrivent la clé `favoris`. L'état est partagé entre le catalogue, la fiche animal et la page Favoris.
- **Animaux ajoutés** : au chargement, `animals.js` lit `animauxPersonnalises` et ajoute ces animaux au tableau `animals` s'ils n'y figurent pas déjà (comparaison par identifiant). Ils sont donc disponibles dans le catalogue, les fiches et les favoris.
- **Messages de contact** : chaque envoi valide est ajouté à la clé `contacts`.
- Les lectures sont protégées par `try / catch` avec retour à un tableau vide si les données sont absentes ou invalides ; l'écriture d'un animal signale une erreur si le stockage du navigateur est plein.

<!-- À COMPLÉTER après relecture de js/adoption.js : stockage éventuel des demandes d'adoption (clé utilisée). -->

Pour réinitialiser les données de démonstration, vider le stockage local du site depuis les outils de développement du navigateur (onglet Application › Local Storage).

---

## Données fictives et limites

- Les animaux, les coordonnées et les textes sont fictifs ; les photos servent uniquement à la démonstration.
- Aucune donnée n'est transmise à un serveur : le formulaire de contact **enregistre** le message dans le navigateur mais **n'envoie aucun e-mail**, et les demandes d'adoption ne sont traitées par aucun service réel.
- Le projet fonctionne sans connexion Internet une fois les fichiers présents en local.

---

## Obtenir de l'aide

- **Problème d'affichage ou de fonctionnement** : vérifier que l'arborescence est respectée (dossiers `css/`, `js/`, `images/` à côté des fichiers `.html`), puis ouvrir la console du navigateur (touche F12) pour repérer d'éventuelles erreurs.
- **Données incohérentes** (favoris ou animaux qui ne correspondent plus) : vider le stockage local du site, comme indiqué dans la section [Persistance locale](#persistance-locale).
- **Question sur le projet** : contacter les auteurs (voir ci-dessous) ou, si le dépôt est hébergé sur GitHub, ouvrir une *issue*. Les coordonnées affichées dans la page Contact du site sont **fictives** et ne permettent pas de joindre les auteurs.

---

## Auteurs et contributions

- **Auteur(s)** : [Prénom NOM] <!-- À renseigner -->
- **Encadrement** : Dr Rim Zarrouk, Polytechnique Sousse (cahier des charges du Sujet 03)
- **Établissement** : Polytechnique Sousse, année universitaire 2026–2027

Il s'agit d'un projet pédagogique. Les suggestions d'amélioration sont les bienvenues (issue ou *pull request* si le dépôt est hébergé sur GitHub).

---

## Licence

Aucune licence n'est définie pour le moment. Le projet est destiné à un usage pédagogique.