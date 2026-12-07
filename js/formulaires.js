
import {
  verifierInscription,
  verifierConnexion,
  reglesManquantes,
  REGLES_MDP
} from "./validation.js";

import { t, tn } from "./langue.js";

/* Champs du formulaire d'inscription */
const CHAMPS_INSCRIPTION = [
  "prenom",
  "nom",
  "email",
  "motDePasse",
  "confirmationMotDePasse",
  "acceptationCgu"
];

/* Lit les informations du formulaire */
export const lire = (formulaire) => {

  const champ = (nom) =>
    formulaire.elements.namedItem(nom);

  return {
    prenom: champ("prenom")?.value ?? "",
    nom: champ("nom")?.value ?? "",
    email: champ("email")?.value ?? "",
    motDePasse: champ("motDePasse")?.value ?? "",

    confirmationMotDePasse:
      champ("confirmationMotDePasse")?.value ?? "",

    acceptationCgu:
      champ("acceptationCgu")?.checked ?? false
  };
};

/* Transforme un code d'erreur en message traduit */
const texteErreur = (code, valeur = "") => {

  if (code === "erreur-mdp") {

    const manquantes = reglesManquantes(valeur);

    const descriptions = manquantes.map(
      (cle) => t(cle)
    );

    return t("erreur-mdp", {
      manque: descriptions.join(", ")
    });
  }

  return t(code || "erreur-requis");
};

/* Marque ou réinitialise un champ */
export const marquer = (champ, codeErreur) => {

  if (!champ) {
    return;
  }

  // Retrouve le message grâce à aria-describedby
  const identifiants = (
    champ.getAttribute("aria-describedby") || ""
  ).split(/\s+/);

  const idErreur = identifiants.find(
    (id) => id.startsWith("erreur-")
  );

  const message = idErreur
    ? document.getElementById(idErreur)
    : null;

  if (!message) {
    return;
  }

  // Champ correct : retire l'indication d'erreur
  if (!codeErreur) {

    champ.removeAttribute("aria-invalid");
    message.textContent = "";

    return;
  }

  // Champ incorrect : affiche le message traduit
  champ.setAttribute("aria-invalid", "true");

  message.textContent = texteErreur(
    codeErreur,
    champ.value
  );
};

/* Crée un résumé avec un lien vers chaque champ incorrect */
export const resumer = (formulaire, erreurs) => {

  const resume = formulaire.querySelector(
    ".resume-erreurs"
  );

  if (!resume) {
    return;
  }

  // Efface le résumé précédent
  resume.replaceChildren();

  const entrees = Object.entries(erreurs);

  // Aucune erreur : masque le résumé
  if (entrees.length === 0) {

    resume.hidden = true;
    return;
  }

  const nombre = entrees.length;

  // Traduit le nombre de champs incorrects
  const introduction = document.createElement("p");

  introduction.textContent = tn("resume", nombre);

  const liste = document.createElement("ul");

  /* Crée un lien pour chaque champ incorrect */
  entrees.forEach(([nom, codeErreur]) => {

    const champ = formulaire.elements.namedItem(nom);

    if (!champ || !champ.id) {
      return;
    }

    // Récupère le label du champ
    const label = formulaire.querySelector(
      `label[for="${champ.id}"]`
    );

    const libelle = label
      ? label.textContent
          .replace(/\s+/g, " ")
          .replace(
            /\s*\((?:obligatoire|required|مطلوب|مطلوبة)\)/gi,
            ""
          )
          .trim()
      : nom;

    const element = document.createElement("li");
    const lien = document.createElement("a");

    lien.href = `#${champ.id}`;

    // Utilise textContent pour éviter les injections HTML
    lien.textContent =
      `${libelle} : ${texteErreur(codeErreur, champ.value)}`;

    // Place le focus sur le champ concerné
    lien.addEventListener("click", (event) => {

      event.preventDefault();
      champ.focus();
    });

    element.append(lien);
    liste.append(element);
  });

  resume.append(introduction, liste);

  // Rend le résumé visible et lui donne le focus
  resume.hidden = false;
  resume.focus();
};

/* Suit les cinq règles du mot de passe pendant la saisie */
export const suivreRegles = (champ) => {

  if (!champ) {
    return;
  }

  const liste = document.querySelector("#regles-mdp");

  if (!liste) {
    return;
  }

  /* Vérifie chaque règle du mot de passe */
  REGLES_MDP.forEach((regle) => {

    const element = liste.querySelector(
      `[data-regle="${regle.cle}"]`
    );

    if (!element) {
      return;
    }

    // Vérifie si la règle est respectée
    const respectee = regle.test(champ.value);

    // Ajoute ou retire la classe ok
    element.classList.toggle("ok", respectee);

    // Actualise le texte pour les lecteurs d'écran
    const texteAccessible = element.querySelector(
      ".visually-hidden"
    );

    if (texteAccessible) {

      texteAccessible.textContent = respectee
        ? t("regle-ok")
        : t("regle-manque");
    }
  });
};

/* Initialise le formulaire d'inscription */
export const initialiserInscription = () => {

  const formulaire = document.querySelector(
    'form.formulaire[action="inscription.html"]'
  );

  // Ne fait rien sur les autres pages
  if (!formulaire) {
    return;
  }

  // Désactive les bulles de validation natives
  formulaire.noValidate = true;

  /* Récupère le champ du mot de passe */
  const champMotDePasse = formulaire.elements.namedItem(
    "motDePasse"
  );

  if (champMotDePasse) {

    // Vérifie les règles à chaque frappe
    champMotDePasse.addEventListener("input", () => {
      suivreRegles(champMotDePasse);
    });

    // Initialise les règles au chargement
    suivreRegles(champMotDePasse);
  }

  // Récupère le message de confirmation
  const etat = formulaire.querySelector(
    "#etat-inscription"
  );

  /* Réinitialise les anciens messages */
  CHAMPS_INSCRIPTION.forEach((nom) => {

    const champ = formulaire.elements.namedItem(nom);

    marquer(champ, null);
  });

  /* Vérifie les données lors de l'envoi */
  formulaire.addEventListener("submit", (event) => {

    // Empêche l'envoi réel du formulaire
    event.preventDefault();

    // Efface l'ancienne confirmation
    if (etat) {
      etat.hidden = true;
      etat.textContent = "";
    }

    // Lit les informations saisies
    const donnees = lire(formulaire);

    // Applique les règles de validation
    const erreurs = verifierInscription(donnees);

    /* Affiche les erreurs à côté des champs */
    CHAMPS_INSCRIPTION.forEach((nom) => {

      const champ = formulaire.elements.namedItem(nom);

      marquer(champ, erreurs[nom] || null);
    });

    // Actualise le résumé des erreurs
    resumer(formulaire, erreurs);

    /* Affiche une confirmation si tout est valide */
    if (
      Object.keys(erreurs).length === 0 &&
      etat
    ) {

      etat.textContent = t("inscription-ok");
      etat.hidden = false;
    }
  });
};

/* Simule une réponse du serveur après 600 ms */
export const simulerServeur = async () => {

  await new Promise((resolve) => {
    setTimeout(resolve, 600);
  });

  // Aucun serveur d'authentification réel
  return { ok: false };
};

/* Initialise le formulaire de connexion */
export const initialiserConnexion = () => {

  const formulaire = document.querySelector(
    'form.formulaire[action="connexion.html"]'
  );

  // Ne fait rien sur les autres pages
  if (!formulaire) {
    return;
  }

  // Désactive les messages de validation natifs
  formulaire.noValidate = true;

  const champEmail = formulaire.elements.namedItem(
    "email"
  );

  const champMdp = formulaire.elements.namedItem(
    "motDePasse"
  );

  const bouton = formulaire.querySelector(
    'button[type="submit"]'
  );

  if (!champEmail || !champMdp || !bouton) {
    return;
  }

  /* Récupère le lien Mot de passe oublié */
  const lienOubli = formulaire.querySelector(
    'a[href="#aide-mot-de-passe"]'
  );

  /* Crée le message d'échec de connexion */
  const message = document.createElement("p");

  message.id = "message-connexion";
  message.className = "message-connexion";

  message.setAttribute("role", "alert");
  message.setAttribute("tabindex", "-1");

  message.hidden = true;

  // Place le message avant le lien ou le bouton
  if (lienOubli) {
    lienOubli.before(message);
  } else {
    bouton.before(message);
  }

  let enCours = false;

  /* Vérifie les données lors de l'envoi */
  formulaire.addEventListener("submit", async (event) => {

    event.preventDefault();

    // Empêche les doubles soumissions
    if (enCours) {
      return;
    }

    // Efface l'ancien message
    message.hidden = true;
    message.textContent = "";

    // Lit les informations saisies
    const donnees = lire(formulaire);

    // Vérifie les champs
    const erreurs = verifierConnexion(donnees);

    // Affiche les éventuelles erreurs
    marquer(champEmail, erreurs.email || null);
    marquer(champMdp, erreurs.motDePasse || null);

    // Affiche le résumé accessible
    resumer(formulaire, erreurs);

    // Arrête si les informations sont incorrectes
    if (Object.keys(erreurs).length > 0) {
      return;
    }

    /* Bloque le bouton pendant la connexion */
    enCours = true;
    bouton.disabled = true;

    formulaire.setAttribute(
      "aria-busy",
      "true"
    );

    try {

      // Attend la réponse simulée du serveur
      const reponse = await simulerServeur();

      if (!reponse.ok) {

        // Message volontairement générique et traduit
        message.textContent = t("connexion-echec");

        message.hidden = false;

        // Efface le mot de passe après l'échec
        champMdp.value = "";

        // Retire l'ancienne erreur du champ
        marquer(champMdp, null);

        // Place le focus sur le message
        message.focus();
      }

    } catch (erreur) {

      // Même message en cas d'erreur technique
      message.textContent = t("connexion-echec");

      message.hidden = false;

      champMdp.value = "";
      marquer(champMdp, null);

      message.focus();

    } finally {

      // Réactive le formulaire
      bouton.disabled = false;

      formulaire.removeAttribute(
        "aria-busy"
      );

      enCours = false;
    }
  });
};