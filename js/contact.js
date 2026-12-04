
document.addEventListener("DOMContentLoaded", function () {

    const formulaire = document.querySelector("#contact-form");
    const messageConfirmation = document.querySelector("#form-message");

    if (!formulaire) return;

    formulaire.addEventListener("submit", function (event) {

        event.preventDefault();

        const nom = document.querySelector("#fullname");
        const email = document.querySelector("#email");
        const sujet = document.querySelector("#subject");
        const message = document.querySelector("#message");

        if (!nom || !email || !sujet || !message) return;

        // Vérifier les champs vides
        if (
            nom.value.trim() === "" ||
            email.value.trim() === "" ||
            sujet.value.trim() === "" ||
            message.value.trim() === ""
        ) {
            afficherMessage("Veuillez remplir tous les champs.", "error");
            return;
        }

        // Vérifier le format de l'email
        const expressionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!expressionEmail.test(email.value.trim())) {
            afficherMessage("Veuillez saisir une adresse email valide.", "error");
            return;
        }

        afficherMessage(
            "Merci " + nom.value.trim() +
            " ! Votre message a été validé.",
            "success"
        );

        formulaire.reset();
    });

    function afficherMessage(texte, type) {

        if (!messageConfirmation) {
            alert(texte);
            return;
        }

        messageConfirmation.textContent = texte;
        messageConfirmation.className = "form-message " + type;
    }

});
