1. Présentation du projet ALTHEA SYSTEMS 

Althea Systems est un site de présentation et de vente d'équipements médicaux destiné aux particuliers et aux professionnels de santé.
Ce projet a été réalisé dans le cadre de trois travaux pratiques :

- Jour 1. Structurer et styliser : Création des pages HTML, structure sémantique et premiers styles CSS.
- Jour 2. Responsive et mise en page : Adaptation aux écrans, accessibilité, sécurité et amélioration de la présentation.
- Jour 3. JavaScript et DOM : Développement des fonctionnalités interactives, du catalogue, de la recherche, des avis clients et du panier.
- Jour 4.  JavaScript avancé et outils de build : recherche avancée, validation des formulaires, sécurité, internationalisation, prise en charge du RTL, npm, Vite et préparation du rendu final.

- L'objectif est de développer un site multipage en HTML5, CSS3 et JavaScript ES6, responsive, accessible et respectant les bonnes pratiques de sécurité et de développement.

Le projet utilise npm et Vite pour le développement et la construction de la version de production.

- Il s'agit d'un projet pédagogique front-end. Les interactions commerciales sont simulées dans le navigateur, sans paiement ni commande réelle.


2. Technologies utilisées
- HTML5 : Structure sémantique des pages
- CSS3 : Mise en forme et responsive design
- Flexbox : Organisation des éléments
- CSS Grid : Grilles et mise en page
- Media Queries : Adaptation aux différents écrans
- CSS Scroll Snap : Carrousels et galeries
- JavaScript ES6 : Fonctionnalités et interactions dynamiques
- DOM API : Création et modification des éléments HTML
- Modules JavaScript : Organisation et réutilisation du code
- Fetch API : Chargement des avis clients
- JSON : Stockage et échange de données structurées
- localStorage : Sauvegarde du panier dans le navigateur
- Git : Gestion des versions
- GitHub : Hébergement et collaboration
- Lighthouse : Audits de performance et d'accessibilité
- W3C Validator : Validation HTML et CSS

Le projet fonctionne sans framework JavaScript et sans système de compilation.

3. Pages réalisées
3.1. Accueil : index.html
- En-tête avec logo et navigation
- Formulaire de recherche rapide
- Choix de langue
- Menu responsive utilisable au clavier
- Carrousel de trois diapositives
- Boutons Précédent et Suivant
- Pastilles indiquant la diapositive active
- Présentation de l'entreprise
- Quatre catégories de produits
- Produits du moment
- Pied de page
- Le carrousel est rendu interactif avec JavaScript.

Le menu peut être ouvert au clavier et fermé avec la touche Échap.

3.2. Catégorie : categorie.html
- Bandeau avec image et titre superposé
- Présentation de la catégorie Diagnostic
- Catalogue de sept produits
- Cartes produits générées en JavaScript
- Grille responsive
- Tri recommandé
- Tri par prix croissant
- Tri par prix décroissant
- Filtre « Disponibles seulement »
- Affichage du nombre de produits
- Produits en rupture de stock placés en dernier
- Boutons désactivés pour les produits épuisés
- Ajout au panier
- Le catalogue utilise les données du fichier js/produits.js.

Un septième produit contenant du HTML est utilisé pour tester la sécurité contre les injections XSS.

La pagination HTML initiale est conservée comme élément de maquette, mais n'est pas utilisée par le catalogue dynamique.

3.3. Produit : produit.html
- Fil d'Ariane
- Galerie de photographies responsive
- Nom et prix du produit actualisés avec JavaScript
- Identification du produit depuis son URL
- Affichage de la disponibilité
- Formulaire d'achat
- Vérification des quantités entre 1 et 10
- Désactivation de l'achat en cas de rupture
- Message de confirmation après ajout au panier
- Description et caractéristiques techniques
- Tableau comparatif des tailles de brassard
- Produits similaires
- Avis clients chargés depuis un fichier JSON
- Calcul automatique de la note moyenne
- Version imprimable
La fiche récupère l'identifiant du produit dans l'adresse.

Exemple :

produit.html?id=tensiometre-consultation

Le nom, le prix et la disponibilité sont récupérés depuis produits.js.
Certaines images et caractéristiques techniques restent des données de démonstration communes aux différentes fiches.

3.4. Recherche : recherche.html
- Recherche rapide depuis l'en-tête
- Recherche avancée par nom
- Normalisation des accents et majuscules
- Filtre par prix minimum
- Filtre par prix maximum
- Filtre de disponibilité
- Tri recommandé
- Tri par prix croissant
- Tri par prix décroissant
- Affichage du nombre de résultats
- Message lorsqu'aucun produit n'est trouvé
- Conservation des paramètres dans l'URL
- Conservation des filtres après rechargement
- Ajout au panier depuis les résultats
Les résultats sont générés automatiquement avec JavaScript.

Le formulaire conserve les champs de recherche par description, caractéristique et catégorie prévus dans la maquette.

Ces derniers ne disposent pas encore d'une logique de filtrage, car les objets du catalogue ne contiennent pas les informations correspondantes.

L'ancienne pagination statique n'est plus utilisée.

3.5. Panier : panier.html
La page Panier a été développée au Jour 3.

Fonctionnalités :

- Affichage des articles ajoutés
- Affichage du nom et du prix des produits
- Modification des quantités
- Suppression des articles
- Calcul du sous-total de chaque ligne
- Calcul du total TTC
- Message lorsque le panier est vide
- Actualisation du compteur dans l'en-tête
- Sauvegarde avec localStorage
- Conservation des articles après actualisation
- Synchronisation entre plusieurs onglets

Les produits et leurs quantités sont conservés localement dans le navigateur.

3.6. Connexion : connexion.html
- Adresse e-mail
- Mot de passe
- Validation HTML des champs
- Messages d'erreur
- Lien vers l'inscription
Le formulaire est préparé pour une future intégration avec un  serveur d'authentification.

Aucune authentification réelle n'est encore disponible.

3.7. Inscription : inscription.html
- Prénom et nom
- Adresse e-mail
- Mot de passe de 12 caractères minimum
- Confirmation du mot de passe
- Acceptation obligatoire des CGU
- Validation HTML des champs
- La création effective d'un compte nécessitera un serveur applicatif.

4. JavaScript Jour 3
Organisation des fichiers
Le code JavaScript est organisé en modules ES6 afin de séparer les responsabilités et de faciliter la maintenance.

Les fichiers sont situés dans Althea-front/js/.
- main.js : Point d'entrée, initialise les fonctionnalités des pages
- produits.js : Contient les données des produits et leur recherche par identifiant
- outils.js : Fonctions utilitaires, notamment le formatage des prix
- tri.js : Tri recommandé et tri par prix
- catalogue.js : Création et affichage des cartes produits
- recherche.js : Recherche, normalisation et filtres
- fiche.js : Affichage dynamique de la fiche et gestion de l'achat
- avis.js : Chargement et affichage sécurisé des avis clients
- panier.js : Gestion des articles, quantités, suppressions et sauvegarde
- vue-panier.js : Affichage du panier et gestion des interactions
- icone-panier.js : Actualisation du compteur et de l'indicateur du panier
- menu.js : Gestion du menu responsive et du clavier
- carrousel.js : Navigation et gestion des pastilles actives
- tests.js : Tests automatiques des fonctions JavaScript

5. Fonctionnalités JavaScript utilisées
Le projet utilise notamment :

- const et let
- Fonctions fléchées
- Déstructuration des objets
- Template literals
- Modules import et export
- map(), filter(), find() et reduce()
- Copie de tableaux avec [...liste]
- URLSearchParams
- createElement()
- textContent
- addEventListener()
- async et await
- fetch()
- JSON.parse() et JSON.stringify()
- localStorage
- Événement storage
- try/catch

Ces fonctionnalités permettent de développer une interface dynamique sans framework.

6. Catalogue et tri des produits
Données des produits
Les produits sont définis dans js/produits.js.
Chaque produit possède :
- id : Identifiant unique
- nom : Nom du produit
- prix : Prix unitaire en euros
- stock : Quantité disponible
- prioritaire : Indique si le produit est mis en avant

7. Règle du tri recommandé
Le catalogue applique l'ordre suivant :

- Produits prioritaires disponibles
- Autres produits disponibles
- Produits en rupture de stock

Les produits épuisés restent toujours placés à la fin, même lorsqu'ils sont prioritaires.

Pour le tri par prix, les produits disponibles sont classés par prix croissant ou décroissant, puis viennent les produits épuisés.

La fonction de tri utilise une copie du tableau pour préserver les données d'origine.

8. Gestion des ruptures de stock
Lorsqu'un produit possède un stock égal à zéro :

- Une indication de rupture est affichée.
- Le bouton d'ajout au panier est désactivé.
- La fonction d'ajout refuse également ce produit.

Cette vérification empêche de dépendre uniquement des restrictions de l'interface.

9. Recherche et filtres
La recherche utilise URLSearchParams pour récupérer les valeurs présentes dans l'adresse.

Exemple : recherche.html?q=tensiometre
La fonction normaliser() permet de rechercher un produit sans tenir compte des majuscules, des accents et des espaces inutiles autour du texte.

Ainsi, les recherches TENSIOMETRE et tensiometre retrouvent les produits contenant le mot « Tensiomètre ».

Les valeurs numériques provenant de l'URL sont vérifiées avant utilisation.
Un prix négatif, une valeur non numérique ou un tri inconnu ne doivent pas provoquer d'erreur JavaScript.

Les produits correspondants sont affichés automatiquement avec afficherCatalogue().

10. Fiche produit et achat
Le module fiche.js récupère l'identifiant du produit sélectionné dans l'URL.
Il met à jour :
- Le nom du produit
- Le prix
- La disponibilité
- Le bouton d'achat
- Le titre de l'onglet
- Le fil d'Ariane lorsque l'élément correspondant est présent

Le formulaire d'achat vérifie que la quantité choisie est un entier compris entre 1 et 10.
Les valeurs incorrectes sont refusées avec un message explicite.

Un produit épuisé ne peut pas être ajouté.

Après un ajout réussi, le compteur du panier est actualisé.

11. Avis clients
Les avis clients sont enregistrés dans :
Althea-front/data/avis.json

Le module avis.js utilise fetch() et async/await pour charger le fichier.
Les données reçues sont vérifiées avant affichage.
Un avis valide doit :

- Correspondre au produit affiché
- Posséder une note entière entre 1 et 5
- Contenir un nom d'auteur
- Contenir un commentaire sous forme de texte
- Les avis invalides sont ignorés.

La moyenne des notes est calculée automatiquement avec reduce().
Les avis utilisés pendant le TP sont fictifs et contiennent volontairement un exemple de code HTML malveillant pour vérifier la protection contre les injections XSS.

Si le fichier JSON ne peut pas être chargé, un message informe l'utilisateur que les avis sont indisponibles.

12. Gestion du panier
- Le panier est géré dans js/panier.js.
Les principales fonctions permettent :
- D'ajouter un produit
- De modifier sa quantité
- De supprimer une ligne
- De compter les articles
- De calculer le total

La page Panier est construite dynamiquement avec le module vue-panier.js.
Les sous-totaux sont calculés à partir du prix et de la quantité de chaque article.

13. Sauvegarde avec localStorage
Le panier est sauvegardé dans le navigateur avec la clé : "althea-panier"
- La sauvegarde utilise JSON.stringify().
- Le chargement utilise JSON.parse() et try/catch.
- Seuls les identifiants et les quantités des produits sont conservés.
- Les prix sont toujours récupérés depuis produits.js.
- Les données sauvegardées sont vérifiées avant utilisation :

- Produit existant dans le catalogue
- Quantité entière
- Quantité comprise entre 1 et 99
- Absence de doublon d'identifiant

Les lignes invalides sont ignorées.

14. Synchronisation entre plusieurs onglets
- L'événement storage permet de détecter les modifications du panier effectuées depuis un autre onglet du même site.
- La fonction recharger() relit les données enregistrées.
- Elle utilise splice() pour remplacer le contenu du tableau sans modifier sa référence.
- Le compteur, les articles et le total du panier sont ensuite actualisés.

Les changements deviennent visibles entre deux onglets sans rechargement manuel.

15. Responsive
Le site a été développé selon une approche Mobile First.
La mise en page utilise Flexbox et CSS Grid pour s'adapter aux différentes largeurs d'écran.

Les principaux formats étudiés sont :
- 320 px : petits téléphones
- 360 px : téléphones
- 768 px : tablettes
- 1 280 px : ordinateurs

16. Problèmes rencontrés et corrections jours 1 et 2
- Problème : Correction
- Images trop grandes sur la page Catégorie : Bandeau au format 16/9 avec object-fit: cover
- Produits affichés verticalement sur ordinateur : Grille CSS responsive
- Organisation de la fiche produit sur ordinateur : Grid avec grid-template-areas
- Avertissement HTML sur la zone du tableau : Remplacement par un div avec role="region"
- Tableau trop large sur téléphone : Défilement horizontal limité au tableau
- Adaptation des couleurs au mode sombre : Variables CSS spécifiques au thème sombre


17. Problèmes rencontrés et corrections jour 3 
- Erreur d'import de mettreAJourIcone : Correction de l'export du module
- Erreur JavaScript dans le carrousel : Correction d'une variable non définie
- Pastilles du carrousel affichées en double : Correction de la génération des indicateurs
- Recherche n'affichant pas les produits : Correction des imports et de l'initialisation JavaScript
- Recherche avancée ne récupérant pas le nom : Lecture du paramètre nom dans l'URL
- Les liens des produits ouvraient la même fiche : Transmission de l'identifiant dans l'adresse
- Nom et prix de la fiche non actualisés : Correction des sélecteurs DOM
- Panier réinitialisé entre les pages: Sauvegarde avec localStorage
- Produits de test réapparaissant après suppression	: Suppression de l'ajout automatique des produits.
- Erreur d'export de la variable panier	: Ajout de export const panier = charger()
- Panier non synchronisé entre les onglets : Utilisation de l'événement storage
- Conflits Git lors d'une Pull Request : Résolution manuelle des conflits
- Ces corrections ont été suivies de tests pour vérifier que les fonctionnalités précédentes restaient opérationnelles.

18. Sécurité
Le projet intègre plusieurs mesures de sécurité :
- Liens externes en HTTPS
- Protection des liens ouvrant un nouvel onglet
- Formulaires de recherche utilisant GET
- Formulaires de compte préparés avec POST
- Politique Content Security Policy (CSP)
- Politique Referrer
- Fichier .gitignore
- Vérification des paramètres provenant des URL
- Validation des quantités
- Vérification des données de localStorage
- Affichage sécurisé avec textContent
- Protection contre les injections XSS

19. Certaines fonctionnalités restent à développer :
- Authentification et création de comptes réels
- Backend et base de données
- Paiement et validation de commande
- Gestion des stocks côté serveur
- Pagination dynamique
- Recherche par description et caractéristiques
- Filtrage fonctionnel par catégorie

- Changement effectif de langue
- Défilement automatique du carrousel
- Données techniques propres à chaque produit
- Avis clients provenant d'une base de données
- Synchronisation du panier entre différents appareils
- Le panier actuel est enregistré dans le navigateur utilisé.
- Les produits, les illustrations et les avis sont des données de démonstration.
- Une version future pourrait intégrer une API, une base de données et un système de paiement.

20. Gestion des versions avec Git
- Le projet utilise Git et GitHub pour gérer les différentes étapes du développement.
- Les modifications ont été organisées en branches, puis intégrées à main à l'aide de Pull Requests.
- Cette organisation permet de suivre les changements et de vérifier les fonctionnalités avant leur fusion.
 
21. Internationalisation : Français, anglais et arabe
L'internationalisation a été ajoutée au Jour 4. Le site prend en charge :
- Français (fr)
- Anglais (en)
- Arabe (ar)

- Organisation des traductions
Les dictionnaires se trouvent dans : Althea-front/public/i18n/
Ils sont répartis dans trois fichiers :
- fr.json
- en.json
- ar.json
- Le module js/langue.js charge les traductions avec fetch().

22. Application des traductions
Les éléments HTML utilisent les attributs suivants :

- data-i18n
- data-i18n-aria-label
- data-i18n-placeholder
- La traduction est appliquée avec textContent pour éviter l'interprétation de code HTML.
- Les messages JavaScript utilisent les fonctions t() et tn().
- La fonction tn() prend en charge les règles de pluriel de la langue sélectionnée.
- Choix de la langue : La priorité est la suivante :

Paramètre lang de l'URL
- Langue sauvegardée dans localStorage
- Langue du navigateur
- Français par défaut

Une traduction française peut être utilisée comme solution de secours lorsqu'une clé est absente dans la langue active.

- Prise en charge du RTL
- L'arabe utilise un affichage de droite à gauche.
- Le module de langue adapte les attributs lang et dir de l'élément HTML.

- Les feuilles CSS et les composants concernés prennent en compte le sens de lecture.
- Les sept pages principales disposent de traductions d'interface. Certaines données de démonstration, comme les commentaires des avis clients ou des caractéristiques propres aux produits, restent dans leur langue d'origine.


23. Althea Systems : front-end
- Site e-commerce de matériel médical en HTML5, CSS3 et JavaScript ES6
(sans framework), construit avec Vite. Projet pédagogique : les achats
et la connexion sont simulés dans le navigateur.

1. Prérequis
- Node.js 20.19 ou plus (node -v)
- Git

2. Installation
- git clone https://github.com/Ruphin-dev/Athea_systems.git
- cd Athea_systems
- npm install

3. Commandes et Rôle 
- npm run dev : Permet de lancer le serveur de développement pour visualiser et tester le site en local.
- npm run build : Crée la version de production du site dans le dossier dist/.
- npm run preview : Lance un serveur local permettant de prévisualiser et de vérifier la version de production.

4. Adresse 
- npm run dev : http://localhost:5173
- npm run preview : http://localhost:4173  

5. Tests
En développement, ouvrir une page avec ?tests
(exemple : http://localhost:5173/categorie.html?tests)

6. Pages
- Accueil : (index.html)
- Catalogue : (categorie.html)
- Produit : (produit.html)
- Panier : (panier.html), 
- Inscription : (inscription.html)
- Connexion : (connexion.html`)
- Recherche : (recherche.html)

7. Fonctionnalités du jour 4
- Données : Les produits sont lus dans public/data/produits.json
  avec fetch. Pendant l'attente, « Chargement du catalogue » s'affiche.
  Quatre erreurs sont gérées (réseau, fichier absent, serveur, JSON abîmé)
  avec un bouton « Réessayer ». Chaque produit reçu est vérifié.
- Recherche avancée : titre, description, caractéristique, prix min et
  max, catégories, disponibilité. Ordre de correspondance : exact, un
  caractère de différence, commence par, contient. Tris par prix, nouveauté
  et disponibilité, dans les deux sens.
- Formulaires : Message d'erreur sous chaque champ, résumé des erreurs
  avec focus, cinq règles du mot de passe cochées pendant la saisie.
  La connexion simule un serveur (600 ms) et affiche toujours
  « E-mail ou mot de passe incorrect. ».
- Langues : français, anglais, arabe (de droite à gauche).
  Choix par ?lang=fr|en|ar, puis langue mémorisée, puis navigateur.
- Outils: npm et Vite (dev, build, preview).

8. Organisation du code dossier, fichier et contenu 
- js/main.js : Point d'entrée : langue, produits, panier, puis les pages. 
- js/produits.js : Lecture et vérification de produits.json.
- js/chargement.js : Indicateur de chargement et message d'erreur.
- js/recherche.js : Critères, correspondance, tris. 
- js/validation.js, js/formulaires.js : Règles et affichage des erreurs.
- js/langue.js : Dictionnaires, t(), tn(), direction du texte. 
- js/panier.js`, js/vue-panier.js : Panier (localStorage).
- public/ : data/, i18n/, img/ (copiés tels quels dans dist/). 
- docs/ intersession.md, securite.md, demo.md 

9. sécurité
- Toute donnée extérieure (JSON, adresse) est vérifiée par liste blanche et affichée avec textContent. 
- Seuls le panier et la langue sont gardés dans
localStorage. Voir docs/securite.md.

10. Limites
- Pas de serveur : Authentification, comptes, paiement et commandes ne sont pas réels. 
- Les avis et certaines caractéristiques sont des données de démonstration.

11. Versions du projet
- Jour 1. Structure HTML et premiers styles
- Jour 2. Responsive, accessibilité, sécurité et audits
- Jour 3. JavaScript, catalogue dynamique, recherche, avis et panier tags Git
- jour 4. Rendu final du TP Jour 4







