
document.addEventListener("DOMContentLoaded", function () {

    const liste = document.querySelector("#cart-items");
    const panierVide = document.querySelector("#empty-cart");
    const sousTotalElement = document.querySelector("#cart-subtotal");
    const livraisonElement = document.querySelector("#cart-delivery");
    const totalElement = document.querySelector("#cart-total");
    const boutonCommande = document.querySelector("#checkout-btn");

    function lirePanier() {
        return JSON.parse(localStorage.getItem("cart")) || [];
    }

    function sauvegarderPanier(panier) {
        localStorage.setItem("cart", JSON.stringify(panier));
    }

    function afficherPrix(prix) {
        return prix.toFixed(3) + " TND";
    }

    function afficherPanier() {

        const panier = lirePanier();

        if (!liste) return;

        liste.innerHTML = "";

        if (panier.length === 0) {
            if (panierVide) panierVide.hidden = false;
        } else {
            if (panierVide) panierVide.hidden = true;
        }

        let sousTotal = 0;

        panier.forEach(function (produit, index) {

            const prix = Number(produit.price);
            const quantite = Number(produit.quantity);
            sousTotal += prix * quantite;

            const article = document.createElement("article");
            article.className = "cart-item";

            const image = document.createElement("img");
            image.src = produit.image;
            image.alt = produit.name;
            image.width = 90;

            const nom = document.createElement("h3");
            nom.textContent = produit.name;

            const prixElement = document.createElement("p");
            prixElement.textContent = afficherPrix(prix);

            const quantiteElement = document.createElement("input");
            quantiteElement.type = "number";
            quantiteElement.min = "1";
            quantiteElement.max = "10";
            quantiteElement.value = quantite;
            quantiteElement.setAttribute("aria-label", "Quantité de " + produit.name);

            quantiteElement.addEventListener("change", function () {

                let nouvelleQuantite = Number(quantiteElement.value);

                if (!Number.isInteger(nouvelleQuantite) ||
                    nouvelleQuantite < 1 ||
                    nouvelleQuantite > 10) {
                    alert("La quantité doit être entre 1 et 10.");
                    quantiteElement.value = quantite;
                    return;
                }

                panier[index].quantity = nouvelleQuantite;
                sauvegarderPanier(panier);
                afficherPanier();
            });

            const supprimer = document.createElement("button");
            supprimer.type = "button";
            supprimer.textContent = "Supprimer";

            supprimer.addEventListener("click", function () {
                panier.splice(index, 1);
                sauvegarderPanier(panier);
                afficherPanier();
            });

            const ligneTotal = document.createElement("p");
            ligneTotal.textContent = "Total : " +
                afficherPrix(prix * quantite);

            article.append(
                image,
                nom,
                prixElement,
                quantiteElement,
                ligneTotal,
                supprimer
            );

            liste.appendChild(article);
        });

        // LIVRAISON GRATUITE POUR CETTE DÉMO
        const livraison = 0;
        const total = sousTotal + livraison;

        if (sousTotalElement) {
            sousTotalElement.textContent = afficherPrix(sousTotal);
        }

        if (livraisonElement) {
            livraisonElement.textContent = afficherPrix(livraison);
        }

        if (totalElement) {
            totalElement.textContent = afficherPrix(total);
        }

        if (boutonCommande) {
            boutonCommande.disabled = panier.length === 0;
        }

        if (typeof window.actualiserCompteur === "function") {
            window.actualiserCompteur();
        }
    }

    // PASSER COMMANDE
    if (boutonCommande) {
        boutonCommande.addEventListener("click", function () {

            const panier = lirePanier();

            if (panier.length === 0) {
                alert("Votre panier est vide !");
                return;
            }

            const confirmation = confirm(
                "Confirmez-vous votre commande ?"
            );

            if (confirmation) {
                localStorage.removeItem("cart");

                alert("Merci pour votre commande chez NatureShop !");

                afficherPanier();
            }
        });
    }

    afficherPanier();

});
