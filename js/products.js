
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. RÉCUPÉRER LES ÉLÉMENTS HTML
    // =====================================

    const recherche = document.querySelector("#product-search");
    const filtre = document.querySelector("#category-filter");
    const produits = document.querySelectorAll(
        "#product-grid .product-card"
    );
    const message = document.querySelector("#no-results");


    // =====================================
    // 2. RÉCUPÉRER LA CATÉGORIE DE L'URL
    // =====================================

    const parametres = new URLSearchParams(window.location.search);
    const categorieURL = parametres.get("categorie");

    if (categorieURL && filtre) {

        // Vérifier que la catégorie existe dans le select
        const optionExiste = Array.from(filtre.options).some(
            option => option.value === categorieURL
        );

        if (optionExiste) {
            filtre.value = categorieURL;
        }

    }


    // =====================================
    // 3. NORMALISER LE TEXTE
    // =====================================

    function normaliserTexte(texte) {

        return texte
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

    }


    // =====================================
    // 4. FONCTION DE FILTRAGE
    // =====================================

    function filtrerProduits() {

        // Récupérer le texte recherché
        const texte = recherche
            ? normaliserTexte(recherche.value)
            : "";

        // Récupérer la catégorie sélectionnée
        const categorie = filtre
            ? filtre.value
            : "";

        let nombreVisible = 0;


        // Parcourir tous les produits
        produits.forEach(function (produit) {

            const nom = normaliserTexte(produit.textContent);

            const categorieProduit = produit.dataset.category;

            // Vérifier la recherche
            const correspondRecherche = nom.includes(texte);

            // Vérifier la catégorie
            const correspondCategorie =
                categorie === "" || categorieProduit === categorie;


            // Afficher ou masquer le produit
            if (correspondRecherche && correspondCategorie) {

                produit.style.display = "";
                nombreVisible++;

            } else {

                produit.style.display = "none";

            }

        });


        // =====================================
        // 5. MESSAGE AUCUN RÉSULTAT
        // =====================================

        if (message) {

            message.hidden = nombreVisible !== 0;

        }

    }


    // =====================================
    // 6. ÉVÉNEMENT DE RECHERCHE
    // =====================================

    if (recherche) {

        recherche.addEventListener("input", function () {

            filtrerProduits();

        });

    }


    // =====================================
    // 7. ÉVÉNEMENT DU FILTRE
    // =====================================

    if (filtre) {

        filtre.addEventListener("change", function () {

            filtrerProduits();

        });

    }


    // =====================================
    // 8. AFFICHAGE INITIAL
    // =====================================

    filtrerProduits();

});
