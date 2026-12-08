# Atelier Mada Premium 3.0.0 — Profil A

## État du chantier

Cette branche contient une première reconstruction standalone du profil A (couturière indépendante). Elle ne remplace pas la branche principale et ne constitue pas encore une livraison finale.

## Socle actuellement implémenté

- Interface responsive ordinateur / tablette / mobile, navigation par modules et thème clair/sombre.
- Français / Malagasy, bascule sans rechargement.
- Stockage local IndexedDB, sans dépendance à un serveur pour les opérations quotidiennes.
- Fiches clients avec recherche, téléphone secondaire, préférences et historique des commandes / mensurations.
- Commandes sur mesure et prêt-à-porter : prix, acompte initial, dates d'essayage et de livraison, étapes de production.
- Paiements multiples, contrôle du solde et modes espèces, MVola, Orange Money et Airtel Money.
- Émission et impression d'un devis avec numéro annuel DEV-AAAA-0001, attribution à la première émission uniquement et réutilisation du numéro lors des réimpressions; instantané des informations du devis conservé.
- Génération d'un reçu individuel REC-AAAA-0001 pour chaque encaissement, y compris l'acompte initial; le reçu conserve un instantané du client, de la commande, du montant, de la date et du mode de paiement. Réimpression depuis le journal de caisse sans réattribuer de numéro.
- Première émission de facture FAC-AAAA-0001 autorisée après livraison; instantané de la commande, du client, du total, des montants encaissés et du solde conservé; réimpression sans réattribuer de numéro.
- Catalogue avec coût tissu, main-d'œuvre, autres coûts, marge et prix estimatif.
- Stock de base, seuil d'alerte et mouvements d'entrée / sortie avec contrôle du stock disponible et des quantités réservées.
- Consommation matière par commande : réservations multiples sans déduction physique, passage en coupe conditionné à une planification, saisie du prélèvement réel et des chutes / pertes, mouvement de sortie lié à la commande et prévention de la double consommation.
- Historique des mensurations par client; modèles Femme / Homme / Enfant / Personnalisé et création de modèles avec champs personnalisés; unités cm / mm / inch; copie d'une prise antérieure et comparaison avec la prise précédente.
- Fiche d'essayage rattachée à la commande : date / heure, résultat, observations ou corrections, prochain rendez-vous et consultation de l'historique.
- Caisse : encaissements et dépenses séparés; distinction entre commandes confirmées, sommes encaissées et sorties.
- Sauvegarde JSON, validation de structure, normalisation/migration du schéma local, remplacement soumis à confirmation avec téléchargement de sécurité et fusion avec détection des identifiants déjà présents.
- Chargement explicite de données exemples, jamais automatique; identification des enregistrements de démonstration, blocage du chargement en double et suppression ciblée après confirmation.
- Mentions NIF / STAT / RCS / TVA facultatives.
- Aucune activation de licence fictive côté navigateur.

## Évolutions ajoutées sur la branche 3.0.0

- Dépenses de caisse catégorisées : loyer, énergie/eau, transport, entretien, salaires, fournitures, télécommunications et autre.
- Clôture journalière de caisse : récapitulatif par moyen de paiement, report du dernier solde espèces clôturé, saisie du comptage réel, calcul de l'écart et conservation des identifiants des mouvements inclus.
- Les clôtures sont des instantanés : elles ne bloquent pas l'ajout ultérieur d'un mouvement antidaté. Un tel ajout doit donc être rapproché manuellement de la clôture enregistrée.
- Les clôtures journalières sont incluses dans les exports, imports et fusions JSON.

## Limites à traiter avant livraison

- Numérotation annuelle DEV, REC et FAC implémentée; séquence BC, annulations formelles et remboursements restent à traiter.
- Bon de commande complet et mentions personnalisables restent à traiter; devis, reçus individuels et facture simple sont en première version.
- Schéma corporel de référence avec repères numérotés et légende reliée aux champs de chaque prise; amélioration de la comparaison (conversion homogène des unités) encore à faire.
- Retouches, avoirs et remboursements d'acomptes à l'annulation; enrichissement des fiches d'essayage (photos, corrections détaillées et validation de production).
- Les réservations de stock sont maintenant reliées aux commandes; la quantité réelle prélevée est déduite une seule fois et les chutes / pertes sont ventilées dans la consommation.
- Fournisseurs : coordonnées, conditions et historique des achats / dettes.
- Achats fournisseurs validés : entrée de stock automatique, coût unitaire et total, référence de facture, paiements partiels, dette restante et sorties de caisse uniquement pour les règlements réellement effectués. Les achats à crédit augmentent la dette sans simuler une sortie de trésorerie.
- Rappels internes, modèles WhatsApp / SMS français et malagasy.
- Compression des photos, logo, import de la version 2.4.1 avec mapping et rapport d'anomalies.
- Migration de schéma, sauvegardes automatiques périodiques, vérification d'intégrité renforcée et restauration transactionnelle.
- Intégration de la licence AppForge V3 avec validation réelle côté serveur; ne pas démarrer le délai d'essai hors validation serveur.
- Tests métier automatisés et essais manuels sur mobile / navigateurs.

## Règles de sécurité et de données

- Pas de secret, clé API ou identifiant technique de serveur dans le HTML.
- Les données métier sont stockées dans IndexedDB sur l'appareil.
- Le PIN local, s'il est ajouté ultérieurement, ne sera pas présenté comme une authentification serveur.
- Les exports JSON contiennent des données en clair : l'utilisateur doit les conserver dans un emplacement protégé.
- Ne pas déclarer une synchronisation cloud active tant que l'intégration n'est pas déployée et testée.

## Vérification effectuée sur cette révision

- Le fichier HTML a été relu depuis la branche GitHub; la copie Android `app/src/main/assets/index.html` est synchronisée avec `index.html`.
- Le bloc JavaScript intégré a passé une vérification de syntaxe avec le parseur JavaScript après les corrections des données de démonstration, de restauration, de numérotation DEV et de génération des reçus REC.
- Aucun workflow GitHub Actions n'a encore été retourné pour le commit de cette révision; aucun résultat CI ni APK ne peut donc être déclaré.
- Le JavaScript intégré passe le parseur après ajout des catégories de dépenses et de la clôture journalière. Les tests fonctionnels IndexedDB, formulaires, paiements, impression et import/export restent à exécuter dans un navigateur réel.
