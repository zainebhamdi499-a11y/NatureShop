
// ======================================
// NATURESHOP - JAVASCRIPT PRINCIPAL
// Accessibilité + Menu + Thème + Panier
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. MENU MOBILE
    // ======================================

    const menuButton = document.querySelector("[data-menu-toggle]");
    const navigation = document.querySelector("#main-navigation");

    if (menuButton && navigation) {

        // Fonction pour ouvrir ou fermer le menu
        function fermerMenu() {

            navigation.classList.remove("is-open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Ouvrir le menu");
        }

        menuButton.addEventListener("click", function () {

            const ouvert = navigation.classList.toggle("is-open");

            menuButton.setAttribute("aria-expanded", String(ouvert));

            menuButton.setAttribute(
                "aria-label",
                ouvert ? "Fermer le menu" : "Ouvrir le menu"
            );

        });

        // Fermer le menu avec la touche Escape
        document.addEventListener("keydown", function (event) {

            if (
                event.key === "Escape" &&
                navigation.classList.contains("is-open")
            ) {
                fermerMenu();
                menuButton.focus();
            }

        });

        // Fermer le menu après avoir choisi une page
        navigation.querySelectorAll("a").forEach(function (lien) {

            lien.addEventListener("click", fermerMenu);

        });

    }


    // ======================================
    // 2. GESTION DU THEME CLAIR / SOMBRE
    // ======================================

    const themeButton = document.querySelector("[data-theme-toggle]");

    // Icône SVG du soleil
    const iconeSoleil = `
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            focusable="false">

            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2"></path>
            <path d="M12 20v2"></path>
            <path d="m4.93 4.93 1.42 1.42"></path>
            <path d="m17.65 17.65 1.42 1.42"></path>
            <path d="M2 12h2"></path>
            <path d="M20 12h2"></path>
            <path d="m6.35 17.65-1.42 1.42"></path>
            <path d="m19.07 4.93-1.42 1.42"></path>

        </svg>
    `;

    // Icône SVG de la lune
    const iconeLune = `
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            focusable="false">

            <path d="M20.9 13A9 9 0 0 1 11 3.1
                     9 9 0 1 0 20.9 13Z"></path>

        </svg>
    `;


    // Récupérer le thème sauvegardé
    let themeSauvegarde = "light";

    try {

        themeSauvegarde = localStorage.getItem("theme") || "light";

    } catch (erreur) {

        console.warn("Impossible de lire le thème sauvegardé.");

    }

    // Vérifier la valeur du thème
    if (!["light", "dark"].includes(themeSauvegarde)) {
        themeSauvegarde = "light";
    }

    // Fonction pour appliquer le thème
    function appliquerTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        if (themeButton) {

            if (theme === "dark") {

                themeButton.innerHTML = iconeSoleil;

                themeButton.setAttribute(
                    "aria-label",
                    "Activer le thème clair"
                );

            } else {

                themeButton.innerHTML = iconeLune;

                themeButton.setAttribute(
                    "aria-label",
                    "Activer le thème sombre"
                );

            }

        }

    }

    // Appliquer le thème initial
    appliquerTheme(themeSauvegarde);

    // Événement du bouton thème
    if (themeButton) {

        themeButton.addEventListener("click", function () {

            const themeActuel =
                document.documentElement.getAttribute("data-theme");

            const nouveauTheme =
                themeActuel === "dark" ? "light" : "dark";

            appliquerTheme(nouveauTheme);

            // Sauvegarder le choix
            try {

                localStorage.setItem("theme", nouveauTheme);

            } catch (erreur) {

                console.warn("Impossible de sauvegarder le thème.");

            }

        });

    }


    // ======================================
    // 3. COMPTEUR DU PANIER
    // ======================================

    function actualiserCompteur() {

        const compteur = document.querySelector(
            ".header__cart-count"
        );

        if (!compteur) return;

        let panier = [];

        // Récupérer le panier
        try {

            panier = JSON.parse(localStorage.getItem("cart")) || [];

        } catch (erreur) {

            console.warn("Le panier sauvegardé est invalide.");

        }

        // Vérifier que le panier est un tableau
        if (!Array.isArray(panier)) {
            panier = [];
        }

        // Calculer la quantité totale
        const total = panier.reduce(function (somme, produit) {

            const quantite = Number(produit.quantity);

            return somme + (
                Number.isFinite(quantite) && quantite > 0
                    ? quantite
                    : 0
            );

        }, 0);

        // Afficher le résultat
        compteur.textContent = total;

        // Accessibilité
        compteur.setAttribute(
            "aria-label",
            total + (total > 1
                ? " articles dans le panier"
                : " article dans le panier")
        );

    }

    // Rendre la fonction disponible aux autres fichiers JS
    window.actualiserCompteur = actualiserCompteur;

    // Actualiser le compteur au chargement
    actualiserCompteur();


});
