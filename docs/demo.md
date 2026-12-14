Branche : Althea_Systems/blob/main/Althea-front
- Page testée : index.html,categorie.html,connexion.html,inscription.html,
panier.html, produit.html, recherche.html
- Camarade évaluateur : Ruphin
- Date : 10/12/2026

La notation repose sur quatre critères, chacun évalué de 0 à 2 points.
- Structure
- Écrans
- Clavier
- Erreurs

1. Objectif
Procédure de vérification et de validation du site ALTHEA SYSTEMS
Cette procédure a pour objectif de vérifier le bon fonctionnement du site ALTHEA SYSTEMS, notamment en matière de structure HTML, de responsive design, d'accessibilité, de gestion des erreurs et de sécurité.

Les tests permettent de détecter les éventuelles anomalies et de vérifier que les corrections apportées fonctionnent correctement avant le rendu final du Jour 4.

2. Vérification de la structure HTML et de l'accessibilité
L'objectif est de contrôler la qualité de la structure HTML et de vérifier que les éléments de la page respectent les bonnes pratiques d'accessibilité.

Points à vérifier :

- Titre principal : Vérifier la présence d'un titre principal <h1> unique et pertinent sur chaque page.
- Hiérarchie des titres : Contrôler l'organisation logique des titres <h2>, <h3>, etc., afin de garantir une structure cohérente du contenu.
- Structure sémantique : Vérifier l'utilisation appropriée des balises HTML telles que <header>, <nav>, <main>, <section>, <article> et <footer>.
- Formulaires : Vérifier que chaque champ de saisie possède un label correctement associé à l'aide des attributs for et id.
- Images : Vérifier la présence d'un attribut alt pertinent pour les images informatives.
- Boutons et liens : vérifier que les éléments interactifs disposent d'un intitulé compréhensible.

Résultat des vérifications : 2.

3. Vérification du responsive design et de l'internationalisation
L'objectif est de s'assurer que le site s'adapte correctement aux différentes tailles d'écran et que les interfaces multilingues restent lisibles et fonctionnelles.

3.1. Tests sur différentes résolutions
Tester l'affichage du site sur les largeurs d'écran suivantes :
- 320 px : vérifier l'affichage sur les petits smartphones.
- 768 px : vérifier l'adaptation sur les tablettes.
- 1 280 px : vérifier la mise en page sur les ordinateurs.

Points à contrôler :
- Absence de débordement horizontal non souhaité.
- Bonne disposition des éléments et des blocs de contenu.
- Lisibilité des textes et des boutons.
- Adaptation des images et des grilles de produits.
- Fonctionnement du menu de navigation.
- Accessibilité des formulaires et des éléments interactifs.

3.2. Vérification des langues
Tester les trois langues disponibles sur le site :
- Français (FR) : vérifier l'affichage des traductions françaises.
- Anglais (EN) : vérifier la traduction des éléments de l'interface.
- Arabe (AR) : vérifier les traductions et l'adaptation de la direction d'écriture de droite à gauche (RTL).

Points à contrôler :

- Traduction correcte des textes et des boutons.
- Absence de clés de traduction manquantes.
- Mise à jour des attributs lang et dir.
- Bonne disposition des éléments en mode RTL.
- Conservation de la langue sélectionnée après actualisation de la page.

Résultat des vérifications : 2

4. Vérification de la navigation au clavier
L'objectif est de vérifier que les principales fonctionnalités du site peuvent être utilisées sans souris.

Procédure de test :

- Utiliser la touche Tab pour parcourir les éléments interactifs de la page.
- Vérifier que le focus est visible sur les liens, boutons et champs de formulaire.
- Utiliser Maj + Tab pour revenir à l'élément précédent.
- Utiliser la touche Entrée pour activer les liens et les boutons.
- Vérifier que les champs de formulaire peuvent être sélectionnés et remplis au clavier.
- Ouvrir le menu de navigation et utiliser la touche Échap pour vérifier qu'il se ferme correctement.
- Vérifier que l'ordre de navigation est logique et cohérent.

Résultat des vérifications : 2.

5. Vérification de la gestion des erreurs et de la sécurité
L'objectif est de vérifier que le site gère correctement les situations anormales et protège les interactions contre les données incorrectes ou potentiellement malveillantes.

5.1. Gestion des fichiers de données indisponibles
- Simuler l'indisponibilité d'un fichier JSON utilisé par le site.
- Vérifier que l'application ne bloque pas son fonctionnement général.
- Contrôler qu'un message d'erreur compréhensible est affiché à l'utilisateur.
- Vérifier que les erreurs sont correctement prises en charge avec try/catch lorsque cela est nécessaire.

5.2. Protection contre les injections HTML et XSS
- Tester une adresse URL contenant du texte HTML potentiellement malveillant.
- Vérifier que le contenu saisi est traité comme du texte et non comme du code HTML exécutable.
- Contrôler l'utilisation de textContent pour afficher les données non fiables.
- Vérifier que les données provenant des paramètres URL et de localStorage sont  correctement contrôlées avant utilisation.

5.3. Validation des formulaires
- Tester l'envoi d'un formulaire avec des champs obligatoires non renseignés.
- Vérifier le format des adresses e-mail.
- Tester les mots de passe ne respectant pas les conditions demandées.
- Vérifier la confirmation du mot de passe lors de l'inscription.
- Tester les valeurs numériques incorrectes, notamment les quantités et les prix.
- Vérifier que les messages d'erreur sont compréhensibles et affichés au bon endroit.

Résultat des vérifications : 1.

6. Vérification après correction des anomalies
Après chaque correction, effectuer de nouveaux tests afin de vérifier que le problème est résolu et que les fonctionnalités déjà développées restent opérationnelles.

Éléments à renseigner :

- Page retestée : Indiquer le nom de la page concernée.
- Problèmes détectés : Décrire les anomalies constatées pendant les tests.
- Corrections apportées : Préciser les modifications réalisées.
- Résultat après correction : Indiquer si le problème est résolu.
- Console JavaScript : Vérifier l'absence d'erreurs bloquantes dans la console du navigateur.
- Validation par un camarade : Indiquer si les tests ont été effectués et validés par un autre étudiant.

Bilan des corrections : 7.

7. Conclusion
Cette procédure de vérification permet de contrôler le bon fonctionnement du site ALTHEA SYSTEMS avant le rendu final du Jour 4.

Elle permet notamment de valider la structure HTML, l'adaptation responsive, l'accessibilité au clavier, le fonctionnement multilingue, la gestion des erreurs et les principales mesures de sécurité.

Les tests réalisés après correction permettent également de s'assurer que les fonctionnalités développées lors des quatre journées restent opérationnelles et que le site répond aux objectifs pédagogiques du projet.


| Critère   | Ce que je vérifie                     | Note (0-2) |
|-----------|---------------------------------------|------------|
| Structure | un h1, titres dans l'ordre, labels    |  2         |
| Écrans    | 320, 768, 1 280 px, sombre, arabe     |   2        |
| Clavier   | Tab, Entrée, Échap ; focus visible    |    1       |
| Erreurs   | fichier absent, adresse piégée        |     2      |

Note totale : 7 / 8