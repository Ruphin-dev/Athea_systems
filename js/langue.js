
const LANGUES = {
    fr: "ltr",
    en: "ltr",
    ar: "rtl"
};

let dico = {};

export function t(cle, variables = {}) {
    let texte = dico[cle] ?? cle;

    for (const [nom, valeur] of Object.entries(variables)) {
        texte = texte.replaceAll(`{${nom}}`, String(valeur));
    }

    return texte;
}

export async function initialiserLangue() {

    const parametres = new URLSearchParams(location.search);
    const demandee = parametres.get("lang");

    const langue = Object.hasOwn(LANGUES, demandee)
        ? demandee
        : "fr";

    try {
        const url = new URL(`../i18n/${langue}.json`, import.meta.url);

        const reponse = await fetch(url);

        if (!reponse.ok) {
            throw new Error(`Erreur HTTP ${reponse.status}`);
        }

        dico = await reponse.json();

        document.documentElement.lang = langue;
        document.documentElement.dir = LANGUES[langue];

        // Traduction des textes
        document.querySelectorAll("[data-i18n]").forEach((element) => {

            const cle = element.dataset.i18n;

            element.textContent = t(cle);
        });

        // Traduction des attributs HTML
        document.querySelectorAll("[data-i18n-attr]").forEach((element) => {

            const specifications = element.dataset.i18nAttr.split(";");

            specifications.forEach((specification) => {

                const [attribut, cle] = specification.split(":");

                if (attribut && cle) {
                    element.setAttribute(attribut.trim(), t(cle.trim()));
                }
            });
        });

    } catch (erreur) {
        console.error("Erreur de traduction :", erreur);
    }
}

