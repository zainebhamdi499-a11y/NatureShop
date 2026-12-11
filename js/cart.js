
document.addEventListener("DOMContentLoaded", function () {

    // 1. RÉCUPÉRER LES ÉLÉMENTS HTML
    const liste = document.querySelector("#cart-items");
    const panierVide = document.querySelector("#empty-cart");

    const sousTotal = document.querySelector("#cart-subtotal");
    const livraison = document.querySelector("#cart-delivery");
    const total = document.querySelector("#cart-total");

    const boutonCommande = document.querySelector("#checkout-btn");


    // 2. RÉCUPÉRER LE PANIER
    function lirePanier() {
        return JSON.parse(localStorage.getItem("cart")) || [];
    }


    // 3. SAUVEGARDER LE PANIER
    function sauvegarder(panier) {
        localStorage.setItem("cart", JSON.stringify(panier));
    }


    // 4. AFFICHER LE PRIX
    function prixTND(prix) {
        return prix.toFixed(3) + " TND";
    }


    // 5. AFFICHER LES PRODUITS
    function afficherPanier() {

        let panier = lirePanier();

        liste.innerHTML = "";

        panierVide.hidden = panier.length !== 0;

        let somme = 0;

        panier.forEach(function (produit, index) {

            somme += produit.price * produit.quantity;

            const article = document.createElement("article");

            const nom = document.createElement("h3");
            nom.textContent = produit.name;

            const prix = document.createElement("p");
            prix.textContent = prixTND(produit.price);

            const quantite = document.createElement("input");
            quantite.type = "number";
            quantite.min = 1;
            quantite.max = 10;
            quantite.value = produit.quantity;

            // Modifier la quantité
            quantite.addEventListener("change", function () {

                let nouvelleQuantite = Number(quantite.value);

                if (nouvelleQuantite < 1 || nouvelleQuantite > 10) {
                    alert("Quantité entre 1 et 10 !");
                    quantite.value = produit.quantity;
                    return;
                }

                panier[index].quantity = nouvelleQuantite;

                sauvegarder(panier);
                afficherPanier();

            });


            // Supprimer le produit
            const supprimer = document.createElement("button");
            supprimer.textContent = "Supprimer";

            supprimer.addEventListener("click", function () {

                panier.splice(index, 1);

                sauvegarder(panier);
                afficherPanier();

            });


            // Afficher le total du produit
            const totalProduit = document.createElement("p");

            totalProduit.textContent =
                "Total : " + prixTND(produit.price * produit.quantity);


            // Ajouter les éléments dans HTML
            article.append(nom, prix, quantite, totalProduit, supprimer);

            liste.appendChild(article);

        });


        // 6. CALCULER LE TOTAL
        const fraisLivraison = 10;

        sousTotal.textContent = prixTND(somme);

        livraison.textContent = prixTND(fraisLivraison);

        total.textContent = prixTND(somme + fraisLivraison);


        // Désactiver le bouton si le panier est vide
        boutonCommande.disabled = panier.length === 0;


        // Actualiser le compteur
        if (window.actualiserCompteur) {
            window.actualiserCompteur();
        }

    }


    // 7. PASSER LA COMMANDE
    boutonCommande.addEventListener("click", function () {

        let panier = lirePanier();

        if (panier.length === 0) {
            alert("Votre panier est vide !");
            return;
        }

        if (confirm("Confirmer votre commande ?")) {

            localStorage.removeItem("cart");

            alert("Merci pour votre commande chez NatureShop !");

            afficherPanier();

        }

    });


    // AFFICHER LE PANIER AU DÉPART
    afficherPanier();

});
