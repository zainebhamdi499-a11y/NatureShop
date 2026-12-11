
document.addEventListener("DOMContentLoaded", function () {

    // 1. LES 6 PRODUITS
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


    // 2. RÉCUPÉRER LE PRODUIT
    const url = new URLSearchParams(window.location.search);
    const id = url.get("product");

    const produit = produits[id];

    if (!produit) {
        document.querySelector("#product-name").textContent =
            "Produit introuvable";
        return;
    }


    // 3. AFFICHER LES INFORMATIONS
    document.querySelector("#breadcrumb-product").textContent = produit.name;
    document.querySelector("#product-name").textContent = produit.name;
    document.querySelector("#product-price").textContent =
        produit.price.toFixed(3) + " TND";

    document.querySelector("#product-description").textContent = produit.description;
    document.querySelector("#product-category").textContent = produit.category;
    document.querySelector("#product-long-description").textContent = produit.longDescription;
    document.querySelector("#product-usage").textContent = produit.usage;

    const image = document.querySelector("#product-image");
    image.src = produit.image;
    image.alt = produit.name;


    // 4. GÉRER LA QUANTITÉ
    const quantite = document.querySelector("#quantity");

    quantite.value = 1;
    quantite.min = 1;
    quantite.max = 10;

    document.querySelector("#increase-quantity").addEventListener("click", function () {

        if (Number(quantite.value) < 10) {
            quantite.value = Number(quantite.value) + 1;
        }

    });

    document.querySelector("#decrease-quantity").addEventListener("click", function () {

        if (Number(quantite.value) > 1) {
            quantite.value = Number(quantite.value) - 1;
        }

    });


    // 5. AJOUTER AU PANIER
    document.querySelector("#add-to-cart").addEventListener("click", function () {

        const nombre = Number(quantite.value);

        if (!Number.isInteger(nombre) || nombre < 1 || nombre > 10) {
            alert("Choisissez une quantité entre 1 et 10.");
            return;
        }

        let panier = JSON.parse(localStorage.getItem("cart")) || [];

        const existant = panier.find(function (element) {
            return element.id === produit.id;
        });

        if (existant) {

            if (existant.quantity + nombre > 10) {
                alert("Maximum 10 produits.");
                return;
            }

            existant.quantity += nombre;

        } else {

            panier.push({
                id: produit.id,
                name: produit.name,
                price: produit.price,
                image: produit.image,
                quantity: nombre
            });

        }

        localStorage.setItem("cart", JSON.stringify(panier));

        document.querySelector("#cart-message").textContent =
            "Produit ajouté au panier avec succès !";

        if (window.actualiserCompteur) {
            window.actualiserCompteur();
        }

    });

});
