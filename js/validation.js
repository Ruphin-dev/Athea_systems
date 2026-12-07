
/* Vérifie le prénom et le nom */
export const verifierNom = (valeur) => {

  const nom = String(valeur ?? "").trim().normalize("NFC");

  if (nom === "") {
    return "erreur-requis";
  }

  // Lettres, espaces, tirets et apostrophes
  const formatValide =
    /^(?=.*\p{L})[\p{L} \p{Pd}'’]+$/u.test(nom);

  if (nom.length > 50 || !formatValide) {
    return "erreur-nom";
  }

  return null;
};

/* Vérifie le format d'une adresse e-mail */
export const verifierEmail = (valeur) => {

  const email = String(valeur ?? "").trim();

  if (email === "") {
    return "erreur-requis";
  }

  const formatValide =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (email.length > 254 || !formatValide) {
    return "erreur-email";
  }

  return null;
};

/* Les cinq règles du mot de passe */
export const REGLES_MDP = [
  {
    cle: "regle-longueur",
    test: (mdp) => [...mdp].length >= 8
  },
  {
    cle: "regle-majuscule",
    test: (mdp) => /\p{Lu}/u.test(mdp)
  },
  {
    cle: "regle-minuscule",
    test: (mdp) => /\p{Ll}/u.test(mdp)
  },
  {
    cle: "regle-chiffre",
    test: (mdp) => /[0-9]/.test(mdp)
  },
  {
    cle: "regle-special",
    test: (mdp) => /[^\p{L}\p{N}\s]/u.test(mdp)
  }
];

/* Renvoie les règles du mot de passe non respectées */
export const reglesManquantes = (valeur) => {

  const mdp = String(valeur ?? "");

  return REGLES_MDP
    .filter((regle) => !regle.test(mdp))
    .map((regle) => regle.cle);
};

/* Vérifie le mot de passe */
export const verifierMotDePasse = (valeur) => {

  const mdp = String(valeur ?? "");

  if (mdp === "") {
    return "erreur-requis";
  }

  if (reglesManquantes(mdp).length > 0) {
    return "erreur-mdp";
  }

  return null;
};

/* Vérifie tous les champs de l'inscription */
export const verifierInscription = (donnees = {}) => {

  const erreurs = {};

  // Vérifie le prénom
  const erreurPrenom = verifierNom(donnees.prenom);

  if (erreurPrenom) {
    erreurs.prenom = erreurPrenom;
  }

  // Vérifie le nom
  const erreurNom = verifierNom(donnees.nom);

  if (erreurNom) {
    erreurs.nom = erreurNom;
  }

  // Vérifie l'adresse e-mail
  const erreurEmail = verifierEmail(donnees.email);

  if (erreurEmail) {
    erreurs.email = erreurEmail;
  }

  // Vérifie le mot de passe
  const erreurMdp = verifierMotDePasse(
    donnees.motDePasse
  );

  if (erreurMdp) {
    erreurs.motDePasse = erreurMdp;
  }

  // Vérifie la confirmation
  const confirmation = String(
    donnees.confirmationMotDePasse ?? ""
  );

  if (confirmation === "") {
    erreurs.confirmationMotDePasse = "erreur-requis";
  } else if (confirmation !== donnees.motDePasse) {
    erreurs.confirmationMotDePasse =
      "erreur-confirmation";
  }

  // Vérifie l'acceptation des CGU
  const cguAcceptees =
    donnees.acceptationCgu === true ||
    donnees.acceptationCgu === "oui";

  if (!cguAcceptees) {
    erreurs.acceptationCgu = "erreur-cgu";
  }

  return erreurs;
};

/* Vérifie les champs de connexion */
export const verifierConnexion = (donnees = {}) => {

  const erreurs = {};

  const erreurEmail = verifierEmail(donnees.email);

  if (erreurEmail) {
    erreurs.email = erreurEmail;
  }

  // En connexion, vérifie uniquement la présence du mot de passe
  if (
    typeof donnees.motDePasse !== "string" ||
    donnees.motDePasse === ""
  ) {
    erreurs.motDePasse = "erreur-requis";
  }

  return erreurs;
};