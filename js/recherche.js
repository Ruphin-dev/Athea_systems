import { produits } from "./produits.js";
import { afficherCatalogue } from "./catalogue.js";
import { ajouter } from "./panier.js";
import { mettreAJourIcone } from "./icone-panier.js";
import { t, tn } from "./langue.js";

/* Normalise un texte : sans accent, en minuscules */
export const normaliser = (texte) =>
  String(texte)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/* Vérifie qu'une valeur est un nombre positif et fini */
export const lireNombre = (texte, parDefaut) => {
  if (texte === null || texte.trim() === "") return parDefaut;
  const nombre = Number(texte);
  if (!Number.isFinite(nombre) || nombre < 0) return parDefaut;
  return nombre;
};

/* Ancien filtre du jour 3 (gardé pour les tests existants) */
export const filtrerProduits = (
  liste,
  { mot = "", prixMin = 0, prixMax = Infinity, dispo = false } = {}
) => {
  const motNormalise = normaliser(mot);
  return liste.filter((p) =>
    normaliser(p.nom).includes(motNormalise) &&
    p.prix >= prixMin && p.prix <= prixMax &&
    (!dispo || p.stock > 0)
  );
};

/* ---------- Listes blanches ---------- */
const CATEGORIES = ["diagnostic", "soins", "mobilier", "consommables"];
const TRIS = ["pertinence", "prix", "nouveaute", "disponibilite"];

/* Lit les critères dans l'adresse (valeurs vérifiées) */
export const lireCriteres = (params) => ({
  titre: (params.get("titre") ?? params.get("q") ?? params.get("nom") ?? "").trim(),
  description: (params.get("description") ?? "").trim(),
  caracteristique: (params.get("caracteristique") ?? "").trim(),
  prixMin: lireNombre(params.get("prixMin"), 0),
  prixMax: lireNombre(params.get("prixMax"), Infinity),
  categories: params.getAll("categorie[]").filter((c) => CATEGORIES.includes(c)),
  dispo: params.get("disponible") === "1",
  tri: TRIS.includes(params.get("tri")) ? params.get("tri") : "pertinence",
  ordre: params.get("ordre") === "desc" ? "desc" : "asc"
});

/* ---------- Ordre de correspondance ---------- */

/* Distance de Levenshtein : lettres à changer, ajouter ou enlever */
export function distance(a, b) {
  let avant = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const ligne = [i];
    for (let j = 1; j <= b.length; j++) {
      const cout = a[i - 1] === b[j - 1] ? 0 : 1;
      ligne[j] = Math.min(avant[j] + 1, ligne[j - 1] + 1, avant[j - 1] + cout);
    }
    avant = ligne;
  }
  return avant[b.length];
}

/* Rang : 1 exact, 2 un caractère de différence, 3 commence par,
   4 contient, 0 pas de correspondance. Recherche vide = 4. */
export function correspondance(texte, recherche) {
  const r = normaliser(recherche);
  if (r === "") return 4;

  const tn_ = normaliser(texte);
  const mots = tn_.split(/[^a-z0-9]+/).filter(Boolean);
  let meilleur = 0;

  for (const cible of [tn_, ...mots]) {
    let rang = 0;
    if (cible === r) rang = 1;
    else if (r.length >= 4 && distance(cible, r) === 1) rang = 2;
    else if (cible.startsWith(r)) rang = 3;
    else if (cible.includes(r)) rang = 4;
    if (rang && (meilleur === 0 || rang < meilleur)) meilleur = rang;
  }
  return meilleur;
}

/* ---------- Tris ---------- */
const COMPARER = {
  prix: (a, b) => a.prix - b.prix,
  nouveaute: (a, b) => (a.dateAjout ?? "").localeCompare(b.dateAjout ?? ""),
  disponibilite: (a, b) => (b.stock > 0) - (a.stock > 0)
};

/* Filtre, classe et trie les produits */
export function chercher(liste, c) {
  const facettesTexte = [
    c.titre && ((p) => correspondance(p.nom, c.titre)),
    c.description && ((p) => correspondance(p.description ?? "", c.description)),
    c.caracteristique &&
      ((p) => correspondance((p.caracteristiques ?? []).join(" "), c.caracteristique))
  ].filter(Boolean);

  const resultats = [];

  for (const p of liste) {
    if (p.prix < c.prixMin || p.prix > c.prixMax) continue;
    if (c.categories.length && !c.categories.includes(p.categorie)) continue;
    if (c.dispo && p.stock <= 0) continue;

    // Chaque facette de texte remplie doit correspondre
    const rangs = facettesTexte.map((f) => f(p));
    if (rangs.some((r) => r === 0)) continue;

    resultats.push({ p, rang: rangs.length ? Math.min(...rangs) : 4 });
  }

  if (c.tri === "pertinence") {
    // À égalité : l'ordre du catalogue (le tri est stable)
    resultats.sort((a, b) => a.rang - b.rang);
  } else {
    const sens = c.ordre === "desc" ? -1 : 1;
    resultats.sort((a, b) => sens * COMPARER[c.tri](a.p, b.p));
  }

  return resultats.map((x) => x.p);
}

/* ---------- Page Recherche ---------- */
export const initialiserRecherche = () => {
  const liste = document.querySelector("#resultats-produits");
  const titre = document.querySelector("#titre-resultats");
  const aucunResultat = document.querySelector("#aucun-resultat");
  if (!liste || !titre || !aucunResultat) return;

  const c = lireCriteres(new URLSearchParams(window.location.search));

  /* Recherche, avec mesure de la durée */
  const debut = performance.now();
  const resultats = chercher(produits, c);
  afficherCatalogue(liste, resultats);
  const duree = performance.now() - debut;
  if (duree > 100) console.warn(`Recherche trop lente : ${duree.toFixed(0)} ms`);

  /* Titre et nombre de résultats (textContent seulement) */
  const nombre = resultats.length;
  const nombreTexte = tn("produits", nombre);
  titre.textContent = c.titre
    ? t("resultats-pour", { mot: c.titre, nombre: nombreTexte })
    : t("tous-produits", { nombre: nombreTexte });

  aucunResultat.hidden = nombre > 0;

  /* Remet chaque choix dans les formulaires */
  const mettre = (selecteur, valeur) => {
    const el = document.querySelector(selecteur);
    if (el) el.value = valeur;
  };

  const champEntete = document.querySelector('header input[name="q"]');
  if (champEntete) champEntete.value = c.titre;

  mettre("#f-nom", c.titre);
  mettre("#f-description", c.description);
  mettre("#f-caracteristique", c.caracteristique);
  mettre("#f-prix-min", c.prixMin > 0 ? String(c.prixMin) : "");
  mettre("#f-prix-max", Number.isFinite(c.prixMax) ? String(c.prixMax) : "");
  mettre("#f-tri", c.tri);
  mettre("#f-ordre", c.ordre);

  const caseDispo = document.querySelector("#f-disponible");
  if (caseDispo) caseDispo.checked = c.dispo;

  document.querySelectorAll('input[name="categorie[]"]').forEach((caseCat) => {
    caseCat.checked = c.categories.includes(caseCat.value);
  });

  /* Masque la pagination statique */
  const pagination = document.querySelector(".pagination");
  if (pagination) pagination.hidden = true;

  /* Ajout au panier depuis les résultats */
  liste.addEventListener("click", (event) => {
    const bouton = event.target.closest("button[data-id]");
    if (!bouton || bouton.disabled) return;
    ajouter(bouton.dataset.id);
    mettreAJourIcone();
  });
};