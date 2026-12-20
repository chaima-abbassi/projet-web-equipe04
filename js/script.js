const form = document.getElementById("formContact");
if (form) {
    form.addEventListener("submit", validerFormulaire);
}

// Afficher un message d'erreur sous un champ
function afficherErreur(id, message) {
    document.getElementById(id).textContent = message;
}

// Colorer la bordure du champ (vert si valide, rouge si invalide)
function colorerChamp(id, valide) {
    const champ = document.getElementById(id);
    champ.style.border = valide ? "2px solid green" : "2px solid red";
}

// 1. Vérifier Nom et Prénom (non vides, lettres uniquement, minimum 3 caractères)
function verifierNom() {
    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();

    const regexLettres = /^[A-Za-zÀ-ÿ\s'-]+$/;
    const nomValide = regexLettres.test(nom) && nom.length >= 3;
    const prenomValide = regexLettres.test(prenom) && prenom.length >= 3;

    afficherErreur("erreurNom",
        nom === "" ? "Last name is required."
        : !nomValide ? "Last name must contain at least 3 letters." : "");

    afficherErreur("erreurPrenom",
        prenom === "" ? "First name is required."
        : !prenomValide ? "First name must contain at least 3 letters." : "");

    colorerChamp("nom", nomValide);
    colorerChamp("prenom", prenomValide);

    return nomValide && prenomValide;
}

// 2. Vérifier Email (contient @ et un point après)
function verifierEmail() {
    const email = document.getElementById("email").value.trim();
    const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    afficherErreur("erreurEmail",
        email === "" ? "Email is required."
        : !emailValide ? "Invalid email address (example@site.com)." : "");

    colorerChamp("email", emailValide);
    return emailValide;
}

// 3. Vérifier Téléphone (exactement 8 chiffres)
function verifierTelephone() {
    const telephone = document.getElementById("telephone").value.trim();
    const telephoneValide = /^\d{8}$/.test(telephone);

    afficherErreur("erreurTelephone",
        telephone === "" ? "Phone number is required."
        : !telephoneValide ? "Phone number must be exactly 8 digits." : "");

    colorerChamp("telephone", telephoneValide);
    return telephoneValide;
}

// 4. Vérifier Date de naissance (remplie et non située dans le futur)
function verifierDate() {
    const date = document.getElementById("date").value;
    const aujourdhui = new Date();
    const dateSaisie = new Date(date);

    const dateValide = date !== "" && dateSaisie < aujourdhui;

    afficherErreur("erreurDate",
        date === "" ? "Date of birth is required."
        : !dateValide ? "Date of birth cannot be in the future." : "");

    colorerChamp("date", dateValide);
    return dateValide;
}

// 5. Vérifier Genre (getElementsByName + boucle for)
function verifierGenre() {
    const choix = document.getElementsByName("genre");
    let coche = false;

    for (let i = 0; i < choix.length; i++) {
        if (choix[i].checked) {
            coche = true;
            break;
        }
    }

    afficherErreur("erreurGenre", coche ? "" : "Please select your gender.");
    return coche;
}

// 6. Vérifier Centres d'intérêt (getElementsByName + boucle for)
function verifierInterets() {
    const choix = document.getElementsByName("interets");
    let coche = false;

    for (let i = 0; i < choix.length; i++) {
        if (choix[i].checked) {
            coche = true;
            break;
        }
    }

    afficherErreur("erreurInterets", coche ? "" : "Please select at least one interest.");
    return coche;
}

// 7. Vérifier Message (entre 10 et 300 caractères)
function verifierMessage() {
    const message = document.getElementById("message").value.trim();
    const valide = message.length >= 10 && message.length <= 300;

    afficherErreur("erreurMessage",
        message === "" ? "Message is required."
        : !valide ? "Message must be between 10 and 300 characters." : "");

    colorerChamp("message", valide);
    return valide;
}

// 8. Valider le formulaire complet
function validerFormulaire(event) {
    event.preventDefault();

    const msgGlobal = document.getElementById("form-message");
    msgGlobal.textContent = "";

    // Utilisation de & pour exécuter toutes les vérifications simultanément
    const ok = verifierNom() &
               verifierEmail() &
               verifierTelephone() &
               verifierDate() &
               verifierGenre() &
               verifierInterets() &
               verifierMessage();

    if (ok) {
        afficherDansTableau();
        viderFormulaire();
        msgGlobal.style.color = "green";
        msgGlobal.textContent = "Your information has been submitted successfully!";
    } else {
        msgGlobal.style.color = "red";
        msgGlobal.textContent = "Please correct the errors in the form.";
    }
}

// 9. Afficher les données validées dans le tableau HTML
function afficherDansTableau() {
    const tableau = document.getElementById("corpsTableau");
    const ligne = tableau.insertRow(-1);

    // Récupérer le genre sélectionné
    const radiosGenre = document.getElementsByName("genre");
    let genreVal = "";
    for (let i = 0; i < radiosGenre.length; i++) {
        if (radiosGenre[i].checked) {
            genreVal = radiosGenre[i].value;
            break;
        }
    }

    // Récupérer les centres d'intérêt cochés
    const casesInterets = document.getElementsByName("interets");
    let listeInterets = [];
    for (let i = 0; i < casesInterets.length; i++) {
        if (casesInterets[i].checked) {
            listeInterets.push(casesInterets[i].value);
        }
    }

    // Insertion des cellules une par une
    ligne.insertCell(0).textContent = document.getElementById("nom").value.trim();
    ligne.insertCell(1).textContent = document.getElementById("prenom").value.trim();
    ligne.insertCell(2).textContent = document.getElementById("email").value.trim();
    ligne.insertCell(3).textContent = document.getElementById("telephone").value.trim();
    ligne.insertCell(4).textContent = document.getElementById("date").value;
    ligne.insertCell(5).textContent = genreVal;
    ligne.insertCell(6).textContent = listeInterets.join(", ");
    ligne.insertCell(7).textContent = document.getElementById("pet").value;
    ligne.insertCell(8).textContent = document.getElementById("message").value.trim();

    // Bouton Supprimer
    const celluleAction = ligne.insertCell(9);
    const bouton = document.createElement("button");
    bouton.textContent = "Delete";
    bouton.type = "button";
    bouton.addEventListener("click", function () {
        supprimerLigne(bouton);
    });
    celluleAction.appendChild(bouton);
}

// 10. Remettre le formulaire à zéro et effacer les messages/bordures
function viderFormulaire() {
    form.reset();

    const erreurs = [
        "erreurNom", "erreurPrenom", "erreurEmail", "erreurTelephone",
        "erreurDate", "erreurGenre", "erreurInterets", "erreurMessage"
    ];
    for (let i = 0; i < erreurs.length; i++) {
        afficherErreur(erreurs[i], "");
    }

    const champs = ["nom", "prenom", "email", "telephone", "date", "pet", "message"];
    for (let i = 0; i < champs.length; i++) {
        document.getElementById(champs[i]).style.border = "";
    }
}

// 11. Supprimer une ligne du tableau
function supprimerLigne(bouton) {
    const ligne = bouton.parentElement.parentElement;
    ligne.remove();
}

// Événement Reset (bouton Clear Form)
if (form) {
    form.addEventListener("reset", function () {
        setTimeout(function () {
            const erreurs = [
                "erreurNom", "erreurPrenom", "erreurEmail", "erreurTelephone",
                "erreurDate", "erreurGenre", "erreurInterets", "erreurMessage"
            ];
            for (let i = 0; i < erreurs.length; i++) {
                afficherErreur(erreurs[i], "");
            }

            const champs = ["nom", "prenom", "email", "telephone", "date", "pet", "message"];
            for (let i = 0; i < champs.length; i++) {
                document.getElementById(champs[i]).style.border = "";
            }

            document.getElementById("form-message").textContent = "";
        }, 0);
    });
}
/* ===== SHOPPING CART PAGE ===== */

// Clé utilisée dans localStorage
const CART_KEY = "pawAndCoCart";
const SHIPPING_FEE = 7.0;
const FREE_SHIPPING_THRESHOLD = 100.0;

// Récupérer le panier
function getCart() {
    const saved = localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) : [];
}

// Sauvegarder le panier
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

// Mettre à jour le compteur dans le header
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countElements = document.querySelectorAll("#cart-count");
    countElements.forEach((el) => {
        el.textContent = totalItems;
    });
}

// Ajouter un produit au panier
function addToCart(product) {
    const cart = getCart();
    const existing = cart.find((item) => item.name === product.name);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart(cart);
}

// Modifier la quantité d'un produit
function changeQuantity(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;

    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    renderCart();
}

// Supprimer un produit
function removeItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

// Vider tout le panier
function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateCartCount();
    renderCart();
}

// Afficher le contenu du panier sur cart.html
function renderCart() {
    const tbody = document.getElementById("cart-items-body");
    const emptyBox = document.getElementById("empty-cart");
    const cartContent = document.getElementById("cart-content");
    const subtotalEl = document.getElementById("cart-subtotal");
    const shippingEl = document.getElementById("cart-shipping");
    const totalEl = document.getElementById("cart-total");
    const msgEl = document.getElementById("free-shipping-msg");

    if (!tbody || !emptyBox || !cartContent) return;

    const cart = getCart();

    if (cart.length === 0) {
        emptyBox.style.display = "block";
        cartContent.style.display = "none";
        return;
    }

    emptyBox.style.display = "none";
    cartContent.style.display = "grid";

    tbody.innerHTML = "";
    let subtotal = 0;

    cart.forEach((item, index) => {
        const lineTotal = item.price * item.quantity;
        subtotal += lineTotal;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div class="cart-product-info">
                    <img src="${item.image}" alt="${item.name}">
                    <strong>${item.name}</strong>
                </div>
            </td>
            <td>${item.price.toFixed(2)} DT</td>
            <td>
                <div class="qty-control">
                    <button type="button" class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button type="button" class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
                </div>
            </td>
            <td><strong>${lineTotal.toFixed(2)} DT</strong></td>
            <td>
                <button type="button" class="btn-remove" onclick="removeItem(${index})">Remove</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = subtotal + shipping;

    subtotalEl.textContent = `${subtotal.toFixed(2)} DT`;
    shippingEl.textContent = shipping === 0 ? "Free" : `${shipping.toFixed(2)} DT`;
    totalEl.textContent = `${total.toFixed(2)} DT`;

    if (shipping === 0) {
        msgEl.textContent = "🎉 Congratulations! You unlocked free shipping.";
    } else {
        const remaining = (FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2);
        msgEl.textContent = `Add ${remaining} DT more to get free shipping!`;
    }
}

// Initialisation au chargement de la page
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    renderCart();

    // Connecter automatiquement tous les boutons "Add to Cart" dans shop.html
    const addButtons = document.querySelectorAll(".add-to-cart-btn");
    addButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const product = {
                name: btn.dataset.name,
                price: parseFloat(btn.dataset.price),
                image: btn.dataset.image
            };
            addToCart(product);

            const originalText = btn.textContent;
            btn.textContent = "Added ✓";
            setTimeout(() => {
                btn.textContent = originalText;
            }, 1000);
        });
    });

    // Bouton "Clear Cart"
    const clearBtn = document.getElementById("clear-cart-btn");
    if (clearBtn) {
        clearBtn.addEventListener("click", clearCart);
    }

    // Bouton "Proceed to Checkout"
    const checkoutBtn = document.getElementById("checkout-btn");
    const checkoutMsg = document.getElementById("checkout-message");
    if (checkoutBtn && checkoutMsg) {
        checkoutBtn.addEventListener("click", () => {
            checkoutMsg.style.display = "block";
            checkoutMsg.textContent = "Thank you for your order! Your PAW & CO. package is being prepared.";
            clearCart();
        });
    }
});
