// Catalogue des produits Althea Systems, lu depuis data/produits.json 
export const produits = [];

// Crée une erreur avec un type : reseau, absent, serveur ou format
export const echec = (type, message) =>
  Object.assign(new Error(message), { type });

// Vérifie qu'un produit reçu est correct
export const produitValide = (p) =>
  p !== null &&
  typeof p === "object" &&
  typeof p.id === "string" && /^[a-z0-9-]+$/.test(p.id) &&
  typeof p.nom === "string" && p.nom.trim() !== "" &&
  Number.isFinite(p.prix) && p.prix >= 0 &&
  Number.isFinite(p.stock) && p.stock >= 0;

// Lit le fichier JSON et remplit le tableau produits 
export async function chargerProduits() {
  let reponse;
  try {
    reponse = await fetch("data/produits.json");
  } catch {
    throw echec("reseau", "pas de réseau");
  }

  if (reponse.status === 404) throw echec("absent", "fichier absent");
  if (!reponse.ok) throw echec("serveur", "serveur en panne");

  let donnees;
  try {
    donnees = await reponse.json();
  } catch {
    throw echec("format", "JSON abîmé");
  }
  if (!Array.isArray(donnees)) throw echec("format", "pas un tableau");

  const valides = donnees
    .filter(produitValide)
    .map((p) => ({
      description: "",
      categorie: "",
      dateAjout: "",
      caracteristiques: [],
      prioritaire: false,
      ...p
    }));

  produits.splice(0, produits.length, ...valides);
}

// Recherche d'un produit par son identifiant 
export const trouverProduit = (id) =>
  produits.find((produit) => produit.id === id);