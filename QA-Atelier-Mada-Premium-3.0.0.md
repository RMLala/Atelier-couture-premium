# Atelier Mada Premium 3.0.0 — Rapport QA

Date : 8 décembre 2026  
Dépôt : `RMLala/Atelier-couture-premium`  
Branche : `atelier-couture-premium-v3.0.0-profile-a`  
Produit AppForge V3 : `ATELIERCOUTUREPREMIUM`  
Worker central : `https://appforge-license-api.lalainaadclick.workers.dev`

## Vérifications automatisées confirmées

Révision contrôlée : `a1bae67567c1af72cafc1d4722ebd2a80110c8b4`  
Workflow : [GitHub Actions #48012914993](https://github.com/RMLala/Atelier-couture-premium/actions/runs/48012914993) — succès.

- Parité exacte entre `index.html` et `app/src/main/assets/index.html`.
- Syntaxe JavaScript embarquée valide.
- Contrôles statiques des modules Profil A/B/C, réception fournisseurs, avoirs, intégrité, pont AppForge et API Android cible 29.
- Tests de séparation des médias Cloud : les URI d'images sont exclues du snapshot; les médias locaux sont préservés lors d'une restauration sur le même appareil.
- Compilation Gradle Release API 29 réussie.
- Vérification de signature APK par `apksigner` réussie.
- Archive de livraison créée et téléversée comme artefact GitHub Actions.

Artefact : `Atelier-Mada-Premium-3.0.0-Livraison-API29`  
ID : `16146712051`  
Contenu : HTML autonome, APK Release API 29 signé et archive complète des sources.

## Fonctions présentes dans cette branche

- Profils A/B/C, clients, commandes, paiements, essayages, mensurations personnalisables.
- Catalogue, coûts/marges estimatives, stock, réservations et consommations.
- Caisse, dépenses catégorisées, clôtures journalières, fournisseurs, achats et dettes.
- Acomptes, remboursements plafonnés, avoirs et garanties.
- Personnel, suivi de paie à la pièce/au jour, avances et équipements/maintenance.
- Tâches de production, analyses, sauvegardes/restauration JSON et migration 2.4.1.
- Sauvegarde complète incluant les médias; sur Android, enregistrement par sélecteur de documents, avec Google Drive si disponible.

## Limites et tests encore nécessaires

1. L'activation/réactivation avec la licence AppForge déjà détenue, le statut réel du produit D1 et les droits Cloud n'ont pas été testés avec le compte de l'utilisateur. Aucun essai de 72 h n'a été consommé pendant la QA.
2. Les tests interactifs réels dans Chrome, Edge et Android WebView restent à faire : IndexedDB, formulaires, photos, impression, import/restauration, réception BC, paie, avoirs et sauvegarde Drive.
3. Les photos et logos sont exclus des snapshots Cloud. Ils restent locaux et sont conservés lors d'une restauration sur le même appareil; ils ne sont pas transférés automatiquement vers un nouvel appareil. Utiliser la sauvegarde complète JSON pour transporter les médias.
4. Le transfert Cloud reste soumis à la limite de taille du Worker (environ 440 Ko selon le SDK actuel); le transfert multi-parties n'est pas implémenté.
5. Les rôles du profil C sont des préférences locales et ne constituent pas une authentification ni une autorisation sécurisée multi-utilisateur.
6. Le suivi de paie à la pièce/au jour n'est pas un moteur de paie réglementaire : bulletins légaux, IRSA, CNAPS, OSTIE et validation comptable ne sont pas implémentés.
7. Le contrôle d'intégrité signale les anomalies, mais la réparation guidée et la configuration avancée des clauses, signatures et modèles documentaires restent à finaliser.

## Conclusion

La livraison technique HTML + APK Release API 29 signé + sources est générée par la CI. L'application ne doit pas encore être déclarée entièrement validée en production tant que les essais réels sur appareils et les contrôles AppForge/Cloud avec la licence existante ne sont pas réalisés.


## Correctif de périmètre des images — 8 décembre 2026

- Téléversement autorisé : photos rattachées aux commandes et logo de l'atelier.
- Téléversement client retiré des formulaires et fiches.
- Téléversement photo des essayages retiré; les notes et dates d'essayage restent disponibles.
- Les anciennes images de fiche client et d'essayage sont écartées lors du chargement/migration; une ancienne image liée à une commande est convertie en photo de commande.
- Les photos de commande sont compressées et acceptent JPG, PNG et WebP; le logo de l'atelier est compressé et affiché dans les paramètres.
- Les photos de commande et le logo restent locaux, sont exclus du snapshot Cloud et sont inclus dans la sauvegarde complète JSON.
- L'icône Android existe déjà : `app/src/main/res/drawable/ic_launcher.xml`, déclarée dans `AndroidManifest.xml` via `android:icon` et `android:roundIcon`.

Ces modifications doivent être considérées comme validées uniquement après succès de la nouvelle exécution CI et vérification de l'artefact correspondant au dernier commit.


## Correctif UX responsive et actions — 8 décembre 2026 — version 3.0.1

- Navigation mobile : quatre raccourcis principaux et menu « Plus » pour accéder à toutes les rubriques, y compris les modules des profils B/C.
- Navigation tablette : rail latéral compact avec icônes SVG et libellés accessibles au survol.
- Navigation desktop : barre latérale complète avec icônes SVG homogènes.
- Icônes d'actions cohérentes, cibles tactiles de 44 px minimum, formulaires et fenêtres modales adaptés aux petits écrans.
- Gestion centralisée des clics par délégation d'événements : les boutons ajoutés dynamiquement dans les fiches et fenêtres modales sont également activés.
- Contrôles QA ajoutés : breakpoints téléphone/tablette, présence du jeu d'icônes, délégation des clics et correspondance des actions déclarées avec le répartiteur.
- Version Android : versionCode 301, versionName 3.0.1. L'identifiant AppForge et les clés locales de licence restent inchangés.

Les tests d'interface sur appareils physiques restent nécessaires après le succès CI.
