
document.addEventListener("DOMContentLoaded", function () {

    // 1. MENU MOBILE
    const menuButton = document.querySelector("[data-menu-toggle]");
    const navigation = document.querySelector("#main-navigation");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            navigation.classList.toggle("is-open");

        });

    }


    // 2. THEME CLAIR / SOMBRE
    const themeButton = document.querySelector("[data-theme-toggle]");

    let theme = localStorage.getItem("theme") || "light";

    document.documentElement.setAttribute("data-theme", theme);

    if (themeButton) {

        themeButton.addEventListener("click", function () {

            if (theme === "light") {
                theme = "dark";
            } else {
                theme = "light";
            }

            document.documentElement.setAttribute("data-theme", theme);

            localStorage.setItem("theme", theme);

        });

    }


    // 3. COMPTEUR DU PANIER
    function actualiserCompteur() {

        const compteur = document.querySelector(".header__cart-count");

        if (compteur) {

            let panier = JSON.parse(localStorage.getItem("cart")) || [];

            let total = 0;

            panier.forEach(function (produit) {
                total = total + Number(produit.quantity);
            });

            compteur.textContent = total;

        }

    }

    window.actualiserCompteur = actualiserCompteur;

    actualiserCompteur();

});
