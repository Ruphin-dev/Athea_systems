# Sécurité côté navigateur

## Ce que la validation côté client ne protège pas
Le navigateur appartient au visiteur : il peut retirer `required`,
désactiver le JavaScript ou modifier la page. La validation améliore
le confort ; seul le serveur protège, et il refera toutes les vérifications.

## Ce qu'on ne garde jamais dans le navigateur
- numéro de carte bancaire
- mot de passe
- données personnelles (nom, e-mail, adresse)
- jeton ou secret

## Ce qu'on garde dans localStorage
- `althea-panier` : identifiants de produits et quantités
- `althea-langue` : la langue choisie

## Autres protections
- Toute donnée extérieure (JSON, adresse) est vérifiée par liste blanche
  et écrite avec `textContent`, jamais avec `innerHTML`.
- Le message de connexion est volontairement vague : « E-mail ou mot de
  passe incorrect. » Il ne dit pas si l'e-mail existe.
- Tout le dossier `dist/` est public : aucun secret dans le code.