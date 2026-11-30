
// Récupération des éléments HTML
const contactForm = document.getElementById("contact-form");

const contactSuccess = document.getElementById("contact-success");

const successMessage = document.getElementById("success-message");

const newMessageButton = document.getElementById("new-message");


// 1. Gestion du formulaire de contact
contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Récupération des valeurs
    const nom = document.getElementById("contact-name").value.trim();

    const email = document.getElementById("contact-email").value.trim();

    const sujet = document.getElementById("contact-subject").value.trim();

    const message = document.getElementById("contact-message").value.trim();


    // Vérification des champs
    if (nom.length < 3) {
        alert("Le nom doit contenir au moins 3 caractères.");
        return;
    }

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    if (sujet.length < 3) {
        alert("Le sujet doit contenir au moins 3 caractères.");
        return;
    }

    if (message.length < 10) {
        alert("Le message doit contenir au moins 10 caractères.");
        return;
    }


    // Création de l'objet message
    const nouveauMessage = {
        id: "MSG-" + Date.now(),
        nom: nom,
        email: email,
        sujet: sujet,
        message: message,
        date: new Date().toLocaleDateString("fr-FR")
    };


    // Récupération des messages enregistrés
    let messages = [];

    try {
        messages = JSON.parse(
            localStorage.getItem("contacts") || "[]"
        );

        if (!Array.isArray(messages)) {
            messages = [];
        }

    } catch (error) {
        messages = [];
    }


    // Ajouter le nouveau message
    messages.push(nouveauMessage);


    // Enregistrer dans LocalStorage
    localStorage.setItem("contacts", JSON.stringify(messages));


    // Afficher la confirmation
    contactForm.hidden = true;
    contactSuccess.hidden = false;

    successMessage.textContent =
        "Merci " + nom +
        " ! Votre message a été enregistré avec succès. " +
        "Référence : " + nouveauMessage.id + ".";

});


// 2. Envoyer un nouveau message
newMessageButton.addEventListener("click", function() {

    contactForm.reset();

    contactSuccess.hidden = true;
    contactForm.hidden = false;

});


// 3. Gestion des questions fréquentes (FAQ)
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function(question) {

    question.addEventListener("click", function() {

        const answer = question.nextElementSibling;

        const isOpen = question.getAttribute("aria-expanded") === "true";

        // Fermer toutes les réponses
        faqQuestions.forEach(function(otherQuestion) {

            otherQuestion.setAttribute("aria-expanded", "false");

            otherQuestion.querySelector("span").textContent = "+";

            otherQuestion.nextElementSibling.hidden = true;

        });

        // Ouvrir la réponse sélectionnée si elle était fermée
        if (!isOpen) {

            question.setAttribute("aria-expanded", "true");

            question.querySelector("span").textContent = "−";

            answer.hidden = false;

        }

    });

});
