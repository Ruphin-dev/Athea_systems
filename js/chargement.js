
import { t } from "./langue.js";

/* Affiche l'indicateur pendant le chargement du catalogue */
export const montrerChargement = (zone) => {

  const etat = document.createElement("div");
  etat.className = "etat-chargement";
  etat.setAttribute("role", "status");

  // Rond utilisé comme indicateur visuel
  const rond = document.createElement("span");
  rond.className = "etat-chargement-rond";
  rond.setAttribute("aria-hidden", "true");

  // Texte accessible et traduit
  const texte = document.createElement("span");
  texte.textContent = t("chargement");

  etat.append(rond, texte);

  // Indique que le contenu principal est en chargement
  const ancienEtat = zone.getAttribute("aria-busy");
  zone.setAttribute("aria-busy", "true");

  // Affiche l'indicateur avant le contenu
  zone.before(etat);

  /* Fonction permettant d'arrêter le chargement */
  return () => {

    etat.remove();

    if (ancienEtat === null) {
      zone.removeAttribute("aria-busy");
    } else {
      zone.setAttribute("aria-busy", ancienEtat);
    }
  };
};

/* Affiche un message adapté aux erreurs de chargement */
export const montrerErreurDonnees = (erreur, zone) => {

  // Types d'erreurs autorisés
  const typesAutorises = [
    "reseau",
    "absent",
    "serveur",
    "format"
  ];

  const type = typesAutorises.includes(erreur?.type)
    ? erreur.type
    : "serveur";

  // Récupère le message traduit
  const texteErreur = t(`donnees-${type}`);

  // Crée une alerte accessible
  const alerte = document.createElement("div");
  alerte.className = "alerte-site";
  alerte.setAttribute("role", "alert");

  const message = document.createElement("p");
  message.textContent = texteErreur;

  // Bouton pour recommencer le chargement
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "btn";
  bouton.textContent = t("reessayer");

  bouton.addEventListener("click", () => {
    window.location.reload();
  });

  alerte.append(message, bouton);

  // Retire une éventuelle ancienne alerte
  zone.querySelectorAll(".alerte-site").forEach(
    (ancienneAlerte) => ancienneAlerte.remove()
  );

  zone.prepend(alerte);

  return alerte;
};