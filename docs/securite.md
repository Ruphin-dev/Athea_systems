1. Sécurité côté navigateur
2.  Ce que la validation côté client ne protège pas
Le navigateur appartient au visiteur : il peut retirer required,
désactiver le JavaScript ou modifier la page. La validation améliore
le confort ; seul le serveur protège, et il refera toutes les vérifications.

3. Ce qu'on ne garde jamais dans le navigateur
- numéro de carte bancaire
- mot de passe
- données personnelles (nom, e-mail, adresse)
- jeton ou secret

4. Ce qu'on garde dans localStorage
- althea-panier : Identifiants de produits et quantités.
- althea-langue : La langue choisie

5. Autres protections
- Toute donnée extérieure (JSON, adresse) est vérifiée par liste blanche
  et écrite avec textContent, jamais avec innerHTML.
- Le message de connexion est volontairement vague : « E-mail ou mot de
  passe incorrect. » Il ne dit pas si l'e-mail existe.
- Tout le dossier dist/ est public : aucun secret dans le code.