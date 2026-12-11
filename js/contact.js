
document.addEventListener("DOMContentLoaded", function () {

    // 1. RÉCUPÉRER LE FORMULAIRE
    const formulaire = document.querySelector("#contact-form");
    const resultat = document.querySelector("#form-message");

    // Vérifier si le formulaire existe
    if (!formulaire) return;


    // 2. ENVOYER LE FORMULAIRE
    formulaire.addEventListener("submit", function (event) {

        event.preventDefault();

        // Récupérer les valeurs
        const nom = document.querySelector("#fullname").value.trim();
        const email = document.querySelector("#email").value.trim();
        const sujet = document.querySelector("#subject").value.trim();
        const message = document.querySelector("#message").value.trim();


        // 3. VÉRIFIER LES CHAMPS
        if (nom === "" || email === "" || sujet === "" || message === "") {

            afficherMessage("Veuillez remplir tous les champs.", "error");
            return;

        }


        // 4. VÉRIFIER L'EMAIL
        const expressionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!expressionEmail.test(email)) {

            afficherMessage("Email invalide !", "error");
            return;

        }


        // 5. AFFICHER LA CONFIRMATION
        afficherMessage("Merci " + nom + " ! Votre message a été validé.", "success");

        formulaire.reset();

    });


    // 6. AFFICHER UN MESSAGE
    function afficherMessage(texte, type) {

        if (resultat) {

            resultat.textContent = texte;
            resultat.className = "form-message " + type;

        } else {

            alert(texte);

        }

    }

});
