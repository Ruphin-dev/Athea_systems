
const LANGUES = {
    fr: "ltr",
    en: "ltr",
    ar: "rtl"
};

const CLE_LANGUE = "althea_langue";

let dico = {};
let langueActuelle = "fr";

/* Fonction de traduction */
export function t(cle, variables = {}) {

    let texte = dico[cle] ?? cle;

    for (const [nom, valeur] of Object.entries(variables)) {
        texte = texte.replaceAll(`{${nom}}`, String(valeur));
    }

    return texte;
}

/* Applique les traductions sur la page */
export function appliquerTraductions() {

    // Traduction des textes
    document.querySelectorAll("[data-i18n]").forEach((element) => {

        const cle = element.dataset.i18n;

        element.textContent = t(cle);
    });

    // Traduction des attributs alt
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {

        element.setAttribute(
            "alt",
            t(element.dataset.i18nAlt)
        );
    });

    // Traduction des attributs aria-label
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {

        element.setAttribute(
            "aria-label",
            t(element.dataset.i18nAriaLabel)
        );
    });

    // Traduction des autres attributs HTML
    document.querySelectorAll("[data-i18n-attr]").forEach((element) => {

        const specifications = element.dataset.i18nAttr.split(";");

        specifications.forEach((specification) => {

            const [attribut, cle] = specification.split(":");

            if (attribut && cle) {

                element.setAttribute(
                    attribut.trim(),
                    t(cle.trim())
                );

            }
        });
    });

}

/* Initialisation de la langue */
export async function initialiserLangue() {

    const parametres = new URLSearchParams(location.search);

    const demandee = parametres.get("lang");

    // Priorité au paramètre présent dans l'adresse
    // Sinon récupération de la langue mémorisée
    // Sinon français par défaut
    const memorisee = localStorage.getItem(CLE_LANGUE);

    const langue = Object.hasOwn(LANGUES, demandee)
        ? demandee
        : Object.hasOwn(LANGUES, memorisee)
            ? memorisee
            : "fr";

    try {

        // Chargement du fichier de traduction
        const url = new URL(`../i18n/${langue}.json`, import.meta.url);

        const reponse = await fetch(url);

        if (!reponse.ok) {
            throw new Error(`Erreur HTTP ${reponse.status}`);
        }

        const traductions = await reponse.json();

        // Mise à jour du dictionnaire
        dico = traductions;

        langueActuelle = langue;

        // Mise à jour de la langue et du sens de lecture
        document.documentElement.lang = langue;

        document.documentElement.dir = LANGUES[langue];

        // Mémorisation de la langue
        localStorage.setItem(CLE_LANGUE, langue);

        // Application des traductions
        appliquerTraductions();

    } catch (erreur) {

        console.error("Erreur de traduction :", erreur);

    }
}

/* Récupération de la langue actuelle */
export function obtenirLangue() {
    return langueActuelle;
}
