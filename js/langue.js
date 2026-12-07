
/* Langues autorisées et sens de lecture */
const LANGUES = {
  fr: "ltr",
  en: "ltr",
  ar: "rtl"
};

const LOCALES = {
  fr: "fr-FR",
  en: "en-GB",
  ar: "ar"
};

const CLE_LANGUE = "althea-langue";

let langueActive = "fr";
let dictionnaire = {};
let dictionnaireFrancais = {};

/* Renvoie la langue active */
export const langueCourante = () => langueActive;

/* Renvoie la locale utilisée pour formater les nombres */
export const locale = () => LOCALES[langueActive];

/* Choisit la langue selon les priorités du TP */
export const choisirLangue = () => {

  const params = new URLSearchParams(
    window.location.search
  );

  // L'adresse a la priorité
  if (params.has("lang")) {

    const demandee = params.get("lang");

    return Object.hasOwn(LANGUES, demandee)
      ? demandee
      : "fr";
  }

  // Puis le choix déjà enregistré
  try {
    const sauvegardee = localStorage.getItem(
      CLE_LANGUE
    );

    if (Object.hasOwn(LANGUES, sauvegardee)) {
      return sauvegardee;
    }
  } catch {
    // Le stockage peut être indisponible
  }

  // Puis la langue du navigateur
  const navigateur = (
    navigator.language || "fr"
  ).split("-")[0].toLowerCase();

  if (Object.hasOwn(LANGUES, navigateur)) {
    return navigateur;
  }

  // Français par défaut
  return "fr";
};

/* Remplace les variables {nom} d'une traduction */
const remplacerVariables = (texte, valeurs = {}) => {

  return texte.replace(
    /\{([a-zA-Z0-9_-]+)\}/g,
    (correspondance, nom) =>
      Object.hasOwn(valeurs, nom)
        ? String(valeurs[nom])
        : correspondance
  );
};

/* Traduit une clé */
export const t = (cle, valeurs = {}) => {

  const texte =
    dictionnaire[cle] ??
    dictionnaireFrancais[cle] ??
    cle;

  return remplacerVariables(texte, valeurs);
};

/* Traduit un message au singulier, duel ou pluriel */
export const tn = (cle, nombre) => {

  const regles = new Intl.PluralRules(
    locale()
  );

  const forme = regles.select(nombre);

  const cleComplete = `${cle}.${forme}`;

  const cleDisponible =
    Object.hasOwn(dictionnaire, cleComplete)
      ? cleComplete
      : `${cle}.other`;

  return t(cleDisponible, { n: nombre });
};

/* Traduit les éléments HTML portant data-i18n */
export const traduirePage = (racine = document) => {

  racine.querySelectorAll("[data-i18n]").forEach(
    (element) => {

      element.textContent = t(
        element.dataset.i18n
      );
    }
  );

  racine.querySelectorAll(
    "[data-i18n-aria-label]"
  ).forEach((element) => {

    element.setAttribute(
      "aria-label",
      t(element.dataset.i18nAriaLabel)
    );
  });

  racine.querySelectorAll(
    "[data-i18n-placeholder]"
  ).forEach((element) => {

    element.setAttribute(
      "placeholder",
      t(element.dataset.i18nPlaceholder)
    );
  });
};

/* Construit les liens du sélecteur de langue */
const preparerLiensLangue = () => {

  document.querySelectorAll(
    "[data-lang]"
  ).forEach((lien) => {

    const choix = lien.dataset.lang;

    if (!Object.hasOwn(LANGUES, choix)) {
      return;
    }

    const adresse = new URL(window.location.href);

    adresse.searchParams.set("lang", choix);

    lien.href =
      adresse.pathname +
      adresse.search +
      adresse.hash;

    if (choix === langueActive) {
      lien.setAttribute("aria-current", "true");
    } else {
      lien.removeAttribute("aria-current");
    }
  });
};

/* Charge le dictionnaire avant les autres composants */
export const initialiserLangue = async () => {

  langueActive = choisirLangue();

  const chargerDictionnaire = async (langue) => {

    const reponse = await fetch(
      `i18n/${langue}.json`
    );

    if (!reponse.ok) {
      throw new Error(
        `Dictionnaire ${langue} introuvable`
      );
    }

    return reponse.json();
  };

  try {

    // Le français sert de langue de secours
    dictionnaireFrancais =
      await chargerDictionnaire("fr");

    dictionnaire = langueActive === "fr"
      ? dictionnaireFrancais
      : await chargerDictionnaire(langueActive);

  } catch (erreur) {

    console.warn(
      "Impossible de charger la traduction :",
      erreur
    );

    langueActive = "fr";
    dictionnaire = dictionnaireFrancais;
  }

  // Définit la langue et le sens d'écriture du document
  document.documentElement.lang = langueActive;
  document.documentElement.dir = LANGUES[langueActive];

  // Mémorise le choix pour les pages suivantes
  try {
    localStorage.setItem(
      CLE_LANGUE,
      langueActive
    );
  } catch {
    // Le site fonctionne même sans stockage
  }

  traduirePage();
  preparerLiensLangue();
};