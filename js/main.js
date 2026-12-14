import { initialiserLangue } from "./langue.js";

import { produits, chargerProduits } from "./produits.js";
import { montrerChargement, montrerErreurDonnees } from "./chargement.js";
import { trierPar, lireTri } from "./tri.js";
import { afficherCatalogue } from "./catalogue.js";

import {
  ajouter,
  CLE,
  recharger,
  initialiserPanier
} from "./panier.js";

import { mettreAJourIcone } from "./icone-panier.js";
import { initialiserMenu } from "./menu.js";
import { initialiserCarrousel } from "./carrousel.js";
import { initialiserFiche } from "./fiche.js";
import { chargerAvis } from "./avis.js";
import { initialiserRecherche } from "./recherche.js";
import {
  initialiserInscription,
  initialiserConnexion
} from "./formulaires.js";
import {
  initialiserVuePanier,
  afficherPanier
} from "./vue-panier.js";

// 1. La langue d'abord : les messages en ont besoin
await initialiserLangue();

//  2. Les produits : attente, puis erreur éventuelle
const zonePrincipale = document.querySelector("main");
const fin = montrerChargement(zonePrincipale);

try {
  await chargerProduits();
} catch (erreur) {
  console.error(erreur);
  montrerErreurDonnees(erreur, zonePrincipale);
} finally {
  fin();
}

// 3. Le panier, seulement maintenant 
initialiserPanier();

// 4. Les composants des pages 
initialiserMenu();
initialiserCarrousel();
initialiserFiche();
chargerAvis();
initialiserRecherche();
initialiserInscription();
initialiserConnexion();

// Éléments du catalogue
const liste = document.querySelector("#liste-produits");
const caseDispo = document.querySelector("#dispo-seulement");
const nombreProduits = document.querySelector("#nb-produits");
const choixTri = document.querySelector("#choix-tri");

if (liste && caseDispo && nombreProduits && choixTri) {
  const parametres = new URLSearchParams(window.location.search);
  choixTri.value = lireTri(parametres.get("tri"));

  //  Filtre, trie et affiche les produits
  const rafraichir = () => {
    const produitsFiltres = caseDispo.checked
      ? produits.filter((produit) => produit.stock > 0)
      : produits;

    const produitsTries = trierPar(produitsFiltres, choixTri.value);

    afficherCatalogue(liste, produitsTries);

    const nombre = produitsTries.length;
    nombreProduits.textContent =
      `${nombre} produit${nombre > 1 ? "s" : ""}`;
  };

  caseDispo.addEventListener("change", rafraichir);

  choixTri.addEventListener("change", () => {
    const adresse = new URL(window.location.href);
    adresse.searchParams.set("tri", choixTri.value);
    history.replaceState(
      null,
      "",
      adresse.pathname + adresse.search + adresse.hash
    );
    rafraichir();
  });

  // Ajout au panier depuis le catalogue 
  liste.addEventListener("click", (event) => {
    const bouton = event.target.closest("button[data-id]");
    if (!bouton || bouton.disabled) {
      return;
    }
    ajouter(bouton.dataset.id);
    mettreAJourIcone();
  });

  rafraichir();
}

// Compteur du panier
mettreAJourIcone();

//  Tests : seulement en développement, avec ?tests
if (
  import.meta.env?.DEV &&
  new URLSearchParams(window.location.search).has("tests")
) {
  const { lancerTests } = await import("./tests.js");
  lancerTests();
}

// Page Panier
if (document.querySelector("#lignes-panier")) {
  initialiserVuePanier();
}

//  Synchronise le panier entre onglets
window.addEventListener("storage", (event) => {
  if (event.key !== CLE) {
    return;
  }
  recharger();
  mettreAJourIcone();
  if (document.querySelector("#lignes-panier")) {
    afficherPanier();
  }
});