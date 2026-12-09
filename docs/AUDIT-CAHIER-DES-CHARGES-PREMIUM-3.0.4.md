# Audit fonctionnel et Premium — Atelier Couture Premium 3.0.4

Date : 9 décembre 2026
Base de travail : branche `atelier-couture-premium-v3.0.4-audit-premium`, issue de la livraison 3.0.3.
Produit AppForge : `ATELIERCOUTUREPREMIUM`.
Worker configuré : `https://appforge-license-api.lalainaadclick.workers.dev`.

## 1. Référentiel et méthode

Le dossier Dropbox Atelier Mada contient les audits 3.0.2 et 3.0.3, mais aucun document séparé intitulé « Cahier des charges ». La comparaison ci-dessous s'appuie donc sur les exigences métier formulées dans les échanges du projet (7 décembre 2026), les audits antérieurs et l'inspection du code de la branche 3.0.3. Elle ne prétend pas remplacer une validation contractuelle sur un cahier des charges officiel qui serait stocké ailleurs.

Légende : **Présent dans le code** = élément identifié dans la source; **Contrôle CI** = contrôle automatisé passé; **À recette** = scénario utilisateur non encore validé de bout en bout; **Limite** = contrainte connue.

## 2. Matrice cahier des charges / code / niveau Premium

| Domaine | Attendu | Constat source 3.0.3 | Statut |
|---|---|---|---|
| Profils | A couturière indépendante, B atelier avec équipe, C atelier structuré; modules masqués sans effacer les données | Choix A/B/C et navigation conditionnelle présents; données restent dans l'état local | Présent dans le code; à tester sur chaque profil |
| Clients | Fiches, téléphones, notes, préférences, historique | Fiches et garde-fous de suppression présents | À recette |
| Mensurations | Modèles personnalisables, unités et historique comparables | Templates de mesures et historique présents | À recette, comparaison multi-dates à contrôler |
| Commandes | Devis/accord, acompte, coupe, essayages, finition, livraison, solde | Cycle de commande et états présents; réservation et consommation matières ajoutées | À recette intégrale; transitions et calculs à éprouver |
| Documents | Devis, reçus, avoirs, documents imprimables/PDF, numérotation séquentielle | Compteurs documentaires, impression et avoirs repérés | À tester; absence de trous de numérotation non prouvée |
| Rappels | Échéances, essayages, livraisons | Logique de rappels présente dans le code | À recette réelle et vérification des dates |
| Catalogue / modèles | Sur-mesure et prêt-à-porter, variantes, coûts et marge | Catalogue et modèles avec coûts, marge, prix conseillé et recettes matières | Présent; coût matière unitaire par ligne non disponible |
| Stock atelier | Réservation à la commande, déduction à la consommation réelle, chutes/pertes | Réservations et consommations séparées présentes; insuffisance bloquante décrite dans audit 3.0.2 | À tester sur commandes simultanées, annulation et pertes |
| Matières du client | Réception, quantité utilisée, quantité rendue et clôture | Collection `customerMaterials`; clôture impose utilisé + rendu = reçu; bloque les étapes ultérieures tant que non clôturée | Présent dans le code; à recette |
| Avance matière client | Avance affectée aux achats, achats plafonnés au solde, remboursement, caisse distincte de la confection | `materialAdvances`, `materialPurchases`, `materialSettlements`; avance exclue du paiement de confection | Calcul isolé vérifié; parcours complet à tester |
| Fournisseurs / achats | Fournisseurs, commandes, réceptions, dettes et règlements | Modules et entités présents | À recette |
| Caisse | Espèces, MVola, Orange Money, Airtel Money, entrées/sorties et clôture | Moyens de paiement et rapprochement journalier présents | À recette et rapprochement comptable |
| Personnel / paie | Équipe, avances, paie à la pièce/au jour | Modules présents | Limite : ce n'est pas un moteur légal de paie CNAPS/OSTIE/IRSA |
| Équipements | Équipements, maintenance, dépenses liées | Modules et garde-fous de traçabilité présents | À recette |
| Analyses | KPI, détail des données sources, filtres | Module analytique présent, KPI de base présents | Vérifier les rapprochements avec la caisse et les commandes |
| Photos | Photos de commande compressées; pas de photo client ni photo d'essayage | Photos commande et logo atelier compressés; images locales | Présent dans le code; taille maximale à éprouver |
| Langues / monnaie | Français, malgache, Ariary | Dictionnaires FR/MG et formatage Ar présents | Relecture malgache complète requise |
| Responsive | Mobile-first, tablette et desktop | Breakpoints, navigation mobile « Plus », rail tablette et sidebar desktop | Contrôle statique CI; appareils physiques non testés |
| Sauvegarde | JSON versionné, intégrité, restauration, migration 2.4.1, sauvegarde complète avec médias | Sauvegarde complète avec médias, sauvegarde locale automatique, import legacy 2.4.1, rapport d'intégrité | Fonctions présentes; scénarios corruption/restauration à tester |
| Cloud | Licence serveur, synchronisation contrôlée, conflits, conservation médias locaux | SDK AppForge, snapshots, empreintes, révisions, gestion de conflit; médias exclus du Cloud | Limite 440 Ko environ; pas de sync multipartite |
| Sécurité | Rôles, permissions, protection des données | Rôles locaux indicatifs et données IndexedDB | Limite majeure : pas d'authentification serveur; rôles locaux non sécurisés |
| Android | APK signé, API 29, icône, backup document picker | Projet Android, icône, WebView local, backup document picker, API29 | CI à valider pour 3.0.4; aucun test téléphone physique |
| Installation HTML | Un seul fichier, ouverture Chrome/Edge, sans PWA imposée | HTML autonome; aucun Service Worker / manifeste PWA requis | Présent |

## 3. Correctifs appliqués en 3.0.4

- Version affichée corrigée de 3.0.2 vers 3.0.4 dans la navigation.
- Métadonnées de sauvegarde complète alignées sur version 3.0.4 et schéma de sauvegarde 5.
- Libellé du profil dans le pied de navigation désormais calculé à partir du profil A/B/C sélectionné.
- Remplacement des confirmations natives `confirm()` par une fenêtre de confirmation intégrée à l'application pour les suppressions concernées.
- Version Android portée à `versionCode 304`, `versionName 3.0.4`; `minSdk 23`, `targetSdk 29`.
- HTML autonome et ressource Android synchronisés à l'identique.
- Tests CI renforcés pour les métadonnées, les confirmations intégrées, la parité HTML et les profils.

## 4. Clarifications techniques importantes

- La base IndexedDB est ouverte avec la version de structure native **2**. Le nombre **5** est le numéro de schéma des données/sauvegardes applicatives; il ne faut pas présenter cela comme une base IndexedDB native version 5.
- Les données métier sont conservées dans un objet d'état sous IndexedDB; les sauvegardes automatiques sont dans un store séparé. La transaction d'écriture de l'état est atomique à l'échelle de cet objet.
- Les photos de commandes et le logo ne sont pas envoyés dans les snapshots Cloud. Ils sont conservés localement et inclus dans la sauvegarde complète avec médias.
- Le rôle local « Responsable / Production / Comptabilité / Lecture seule » ne constitue pas une barrière de sécurité. Toute personne ayant accès au navigateur/profil local peut potentiellement accéder aux données.
- Le Cloud est limité à environ 440 Ko par snapshot dans le SDK actuel; les transferts fractionnés ne sont pas développés.
- Le Worker et l'identifiant produit sont configurés dans le code, mais l'activation réelle, le produit D1, les droits Cloud et une synchronisation réelle n'ont pas été validés avec la licence de l'utilisateur.
- Le profil de paie ne produit pas les déclarations et bulletins réglementaires malgaches.

## 5. Contrôles réalisés et non réalisés

### Contrôles automatisés disponibles
- Parité binaire du HTML autonome et de l'asset Android.
- Syntaxe JavaScript embarquée.
- Couverture des actions déclarées et interactions déléguées des modales.
- Configuration Android API29, compilation Release et vérification de signature via `apksigner` (à confirmer par le run 3.0.4 final).
- Contrôles de séparation des médias dans les snapshots Cloud.
- Contrôles ciblés de calcul des avances matières documentés dans le rapport QA 3.0.3.

### Recette manuelle encore obligatoire
- Chrome et Edge : création client, mesures, devis, commande, acompte, changements d'étape, essayages, livraison, solde.
- Matières : stock atelier, tissu client, avance matière, achat, remboursement, clôture et annulation.
- Fournisseurs, dettes, caisse, clôtures, avoirs, personnel, paie, maintenance et tâches.
- Import d'une sauvegarde 2.4.1, fusion, restauration complète avec médias, intégrité et récupération après fermeture brutale.
- Android : installation, ouverture hors ligne, navigation tactile, partage/backup et restauration.
- Activation licence réelle, statut D1 et synchronisation Cloud avec données de test.

## 6. Conclusion

La version 3.0.3 apporte bien les flux spécifiques de matières fournies par le client et d'avances matières séparées des acomptes de confection. La version 3.0.4 corrige les incohérences de version, l'étiquette de profil et les confirmations natives identifiées pendant l'audit.

**Verdict : candidate de livraison technique, pas encore certifiée production.** La qualification Premium peut être considérée comme avancée sur la couverture fonctionnelle et l'ergonomie, mais elle reste conditionnée à la CI 3.0.4 réussie, à la recette réelle sur appareils, et à la validation de la licence/Cloud avec le compte utilisateur.
