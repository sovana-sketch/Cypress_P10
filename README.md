# Tests automatisés Cypress – Eco Bliss Bath

Ce dépôt contient les tests automatisés du site Eco Bliss Bath.

Les tests couvrent l'API, la connexion et le panier.

Le site lui-même n'est pas dans ce dépôt. Il se trouve dans le dépôt [Eco-Bliss-Bath-V2](https://github.com/OpenClassrooms-Student-Center/Eco-Bliss-Bath-V2).

## Prérequis

- Node en version 22 ou plus.
- Docker, pour faire tourner le site et son API.
- Un navigateur Chrome ou Firefox.

## 1. Démarrer le site à tester

Les tests ont besoin du site et de l'API en marche.

1. Clone le dépôt du site, puis lance l'API :

```bash
git clone https://github.com/OpenClassrooms-Student-Center/Eco-Bliss-Bath-V2.git
cd Eco-Bliss-Bath-V2
docker compose up -d
```

2. Démarre le site :

```bash
cd frontend
npm install
npm start
```

Le site s'ouvre sur http://localhost:4200.

L'API répond sur http://localhost:8081.

Laisse le site tourner pendant les tests.

## 2. Installer les tests

Dans un autre terminal, à la racine de ce dépôt :

```bash
npm install
```

## 3. Lancer les tests

### Avec l'interface

```bash
npm run cy:open
```

1. Choisis « E2E Testing ».
2. Choisis un navigateur.
3. Clique sur le fichier de test à lancer.

### Dans le terminal

```bash
npm test
```

Tous les tests se lancent sans ouvrir de fenêtre.

Les résultats s'affichent dans le terminal.

## 4. Résultat attendu : 42 tests, dont 5 échouent volontairement

Le projet compte 42 tests répartis dans 10 fichiers.

37 tests passent. 5 tests échouent, et c'est voulu.

Chacun de ces 5 tests prouve une anomalie du site. Ces anomalies sont décrites dans le bilan des tests, fourni à part avec le rendu du projet.

| Fichier | Test | Anomalie prouvée |
| --- | --- | --- |
| `Api_test/api_user_test.cy.ts` | Accès à la route `/me` sans connexion | L'API répond par une erreur serveur (500) au lieu de 401 « non autorisé ». |
| `Api_test/api_test_reviews.cy.ts` | Commentaire d'un avis | L'API renvoie intact un script injecté dans le commentaire (faille XSS). |
| `Api_test/api_orders.cy.ts` | Prénom d'une commande | L'API renvoie intact un script injecté dans le prénom (faille XSS). |
| `Api_test/api_orders.cy.ts` | Commande à quantité zéro | L'API accepte une commande avec une quantité à zéro. |
| `Api_test/api_orders.cy.ts` | Ajout au panier d'un produit en rupture de stock | L'API accepte d'ajouter au panier un produit dont le stock est à zéro ou négatif. |

Dans le code, ces tests portent la mention « anomalie connue ».

Ils passeront au vert quand le site sera corrigé.

Un autre test XSS, `Smoke_test/Smoke_test_xss.cy.ts`, passe : il vérifie que l'API refuse un texte à la place de la quantité lors de l'ajout au panier.

## 5. Lire le rapport

Chaque `npm test` produit un rapport web avec Mochawesome.

Il montre les tests réussis et échoués.

Ouvre ce fichier dans ton navigateur :

`cypress/reports/html/index.html`

## Structure des tests

Les tests sont dans `cypress/e2e`.

- `Api_test` : les tests de l'API.
- `Smoke_test` : les tests de base, pour vérifier que le site s'affiche, plus un test de sécurité (XSS sur l'ajout au panier).
- `login.cy.ts` : les tests de connexion.
- `Cart.cy.ts` : le parcours d'achat, de la fiche produit jusqu'à la commande, avec 1 produit, puis 100 produits.

Les données de connexion sont dans `cypress/fixtures/user.json`.

Les commandes `cy.login()` et `cy.apiLogin()` sont dans `cypress/support/commands.ts`.
