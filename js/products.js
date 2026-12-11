
document.addEventListener("DOMContentLoaded", function () {

    // Récupérer les éléments HTML
    const recherche = document.querySelector("#product-search");
    const filtre = document.querySelector("#category-filter");
    const produits = document.querySelectorAll(".product-card");
    const message = document.querySelector("#no-results");


    // Récupérer la catégorie depuis l'URL
    const parametres = new URLSearchParams(window.location.search);
    const categorie = parametres.get("categorie");

    if (categorie && filtre) {
        filtre.value = categorie;
    }


    // Fonction pour chercher et filtrer
    function filtrerProduits() {

        const texte = recherche ? recherche.value.toLowerCase() : "";
        const categorieChoisie = filtre ? filtre.value : "";

        let nombre = 0;

        produits.forEach(function (produit) {

            const nom = produit.textContent.toLowerCase();
            const categorieProduit = produit.dataset.category;

            if (
                nom.includes(texte) &&
                (categorieChoisie === "" || categorieProduit === categorieChoisie)
            ) {

                produit.style.display = "";
                nombre++;

            } else {

                produit.style.display = "none";

            }

        });

        // Afficher le message si aucun produit
        if (message) {
            message.hidden = nombre > 0;
        }

    }


    // Quand on écrit dans la recherche
    if (recherche) {
        recherche.addEventListener("input", filtrerProduits);
    }

    // Quand on change la catégorie
    if (filtre) {
        filtre.addEventListener("change", filtrerProduits);
    }

    // Affichage initial
    filtrerProduits();

});
