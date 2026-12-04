
document.addEventListener("DOMContentLoaded", function () {

    // LISTE DES PRODUITS
    const produits = {

        serum: {
            id: "serum",
            name: "Sérum Éclat",
            price: 45,
            image: "assets/images/serum.webp",
            category: "Soins du visage",
            description: "Un sérum naturel pour une peau lumineuse.",
            longDescription: "Découvrez un soin naturel conçu pour sublimer votre peau au quotidien.",
            usage: "Appliquer quelques gouttes sur une peau propre."
        },

        creme: {
            id: "creme",
            name: "Crème Hydratante",
            price: 35,
            image: "assets/images/creme.webp",
            category: "Soins du visage",
            description: "Une crème douce pour hydrater votre peau.",
            longDescription: "Une crème hydratante adaptée à votre routine quotidienne.",
            usage: "Appliquer matin et soir sur une peau propre."
        },

        savon: {
            id: "savon",
            name: "Savon Naturel",
            price: 18,
            image: "assets/images/savon.webp",
            category: "Savons naturels",
            description: "Un savon naturel pour nettoyer votre peau.",
            longDescription: "Un savon naturel pour un nettoyage doux.",
            usage: "Faire mousser avec de l'eau puis rincer."
        },

        huile: {
            id: "huile",
            name: "Huile Essentielle",
            price: 50,
            image: "assets/images/huile.webp",
            category: "Huiles essentielles",
            description: "Une huile naturelle pour votre bien-être.",
            longDescription: "Une huile à intégrer à votre routine de bien-être.",
            usage: "Respecter les conseils d'utilisation indiqués sur le produit."
        },

        // NOUVEAU PRODUIT 1
        masque: {
            id: "masque",
            name: "Masque Purifiant",
            price: 28,
            image: "assets/images/natureshop_masque_purifiant.png",
            category: "Soins du visage",
            description: "Un masque naturel pour purifier la peau.",
            longDescription: "Un soin naturel pour nettoyer et purifier votre peau.",
            usage: "Appliquer sur le visage, laisser agir puis rincer."
        },

        // NOUVEAU PRODUIT 2
        lait: {
            id: "lait",
            name: "Lait Corporel",
            price: 32,
            image: "assets/images/natureshop_lait_corporel.png",
            category: "Cosmétiques",
            description: "Un lait corporel pour hydrater votre peau.",
            longDescription: "Un soin hydratant pour prendre soin de votre corps.",
            usage: "Appliquer quotidiennement sur le corps."
        }

    };

    // RÉCUPÉRER LE PRODUIT DEPUIS L'URL
    const parametres = new URLSearchParams(window.location.search);
    const idProduit = parametres.get("product");
    const produit = produits[idProduit];

    // VÉRIFIER LE PRODUIT
    if (!produit) {
        const nom = document.querySelector("#product-name");

        if (nom) {
            nom.textContent = "Produit introuvable";
        }

        return;
    }

    // AFFICHER LES INFORMATIONS
    function afficherTexte(selecteur, valeur) {
        const element = document.querySelector(selecteur);

        if (element) {
            element.textContent = valeur;
        }
    }

    afficherTexte("#breadcrumb-product", produit.name);
    afficherTexte("#product-name", produit.name);
    afficherTexte("#product-price", produit.price.toFixed(3) + " TND");
    afficherTexte("#product-description", produit.description);
    afficherTexte("#product-category", produit.category);
    afficherTexte("#product-long-description", produit.longDescription);
    afficherTexte("#product-usage", produit.usage);

    // AFFICHER IMAGE
    const image = document.querySelector("#product-image");

    if (image) {
        image.src = produit.image;
        image.alt = produit.name;
    }

    // GESTION QUANTITÉ
    const quantite = document.querySelector("#quantity");
    const diminuer = document.querySelector("#decrease-quantity");
    const augmenter = document.querySelector("#increase-quantity");

    if (quantite) {
        quantite.value = 1;
        quantite.min = 1;
        quantite.max = 10;
    }

    if (diminuer && quantite) {
        diminuer.addEventListener("click", function () {

            const valeur = Number(quantite.value);

            quantite.value = Math.max(1, valeur - 1);

        });
    }

    if (augmenter && quantite) {
        augmenter.addEventListener("click", function () {

            const valeur = Number(quantite.value);

            quantite.value = Math.min(10, valeur + 1);

        });
    }

    // AJOUTER AU PANIER
    const boutonAjouter = document.querySelector("#add-to-cart");
    const message = document.querySelector("#cart-message");

    if (boutonAjouter) {

        boutonAjouter.addEventListener("click", function () {

            const nombre = quantite ? Number(quantite.value) : 1;

            // Vérifier quantité
            if (!Number.isInteger(nombre) || nombre < 1 || nombre > 10) {
                alert("Choisissez une quantité entre 1 et 10.");
                return;
            }

            // Récupérer panier
            let panier = JSON.parse(localStorage.getItem("cart")) || [];

            // Chercher produit existant
            const produitExistant = panier.find(function (element) {
                return element.id === produit.id;
            });

            if (produitExistant) {

                // Limite quantité totale
                if (produitExistant.quantity + nombre > 10) {
                    alert("La quantité maximale pour ce produit est de 10.");
                    return;
                }

                produitExistant.quantity += nombre;

            } else {

                // Ajouter nouveau produit
                panier.push({
                    id: produit.id,
                    name: produit.name,
                    price: produit.price,
                    image: produit.image,
                    quantity: nombre
                });

            }

            // Sauvegarder panier
            localStorage.setItem("cart", JSON.stringify(panier));

            // Message confirmation
            if (message) {
                message.textContent = "Produit ajouté au panier avec succès !";
            } else {
                alert("Produit ajouté au panier !");
            }

            // Actualiser compteur
            if (typeof window.actualiserCompteur === "function") {
                window.actualiserCompteur();
            }

        });

    }

});
