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
- Bons de commande fournisseurs BC annuels multi-lignes (jusqu’à quatre articles par bon) avec total automatique et impression; la personnalisation complète des mentions reste à traiter.
- Schéma corporel de référence avec repères numérotés et légende reliée aux champs de chaque prise; amélioration de la comparaison (conversion homogène des unités) encore à faire.
- Retouches post-livraison gratuites / payantes / garantie avec paiements séparés et facture complémentaire; annulation avec motif, remboursement plafonné aux encaissements nets, historique et documents conservés. Les avoirs formels et workflows complexes de garantie restent à traiter.
- Les réservations de stock sont maintenant reliées aux commandes; la quantité réelle prélevée est déduite une seule fois et les chutes / pertes sont ventilées dans la consommation.
- Fournisseurs : coordonnées, conditions et historique des achats / dettes.
- Achats fournisseurs validés : entrée de stock automatique, coût unitaire et total, référence de facture, paiements partiels, dette restante et sorties de caisse uniquement pour les règlements réellement effectués. Les achats à crédit augmentent la dette sans simuler une sortie de trésorerie.
- Rappels de base sur le tableau de bord (essayages et livraisons du jour / retards); liens WhatsApp et SMS préremplis en français ou malagasy selon la langue active. L'envoi reste confirmé par l'utilisateur dans l'application externe.
- Photos client et essayage compressées; logo atelier et mentions NIF / STAT / RCS / TVA facultatives dans les documents; import de sauvegarde 2.4.1 avec mapping des clients, commandes, mensurations, stock, caisse, fournisseurs, achats et catalogue. Personnel et tâches historiques sont conservés dans une archive de migration, non convertis en modules actifs.
- Migration IndexedDB v2 avec magasin de sauvegardes automatiques quotidiennes (7 dernières copies), restauration confirmée avec copie de sécurité, import JSON en fusion ou remplacement. Vérification d'intégrité avancée et restauration transactionnelle restent à renforcer.
- SDK AppForge V3 restauré depuis la version 2.4.1 : activation par code, essai 72 h, vérification / révocation serveur, conservation des clés locales existantes du produit ATELIERCOUTUREPREMIUM, jeton Cloud et synchronisation de snapshots. L'exécution réelle sur appareil et la validation des droits par le Worker restent à confirmer en test.
- Tests métier automatisés et essais manuels sur mobile / navigateurs.

## Évolutions complémentaires intégrées sur la branche

- Annulation de commande avec motif et remboursement contrôlé; les numéros de documents émis ne sont pas supprimés.
- Retouches liées à la commande livrée, suivi du coût, règlements distincts et facture complémentaire sans modifier la facture d'origine.
- Rappels WhatsApp / SMS préremplis, sans prétendre que le message a été envoyé.
- Recherche client sans sensibilité aux accents, téléphone principal / secondaire et fusion contrôlée de fiches avec rattachement de l'historique.
- Comparaison des mensurations convertie en centimètres sans modifier les valeurs sources.
- Bons BC annuels, photos compressées, logo atelier, mentions légales facultatives et sauvegardes locales automatiques.
- Tableau de bord : chiffre d'affaires reconnu à la livraison (et vente prêt-à-porter), encaissements à leur date de caisse, soldes, trésorerie enregistrée, dettes fournisseurs et rappels du jour.
- AppForge Cloud : première synchronisation et conflits nécessitent un choix explicite local / distant; restauration distante précédée d'un export JSON local.

## Reste à traiter avant validation finale

- Profils B et C : gestion complète de l'équipe, personnel, rémunérations / pièces, équipements, maintenance, permissions et rapports avancés.
- Assistant de premier démarrage complet, photos / logo sur tous les écrans pertinents et formulaires de mentions légales entièrement configurables.
- Rapprochement direct d’un bon BC vers la réception / l’achat, avec ventilation des paiements et dettes fournisseurs.
- Avoirs formels, workflow complet de remboursement partiel hors annulation et retouches avec garantie documentée.
- Vérification réelle de l'activation / réactivation AppForge avec une licence existante sur Android et navigateur, synchronisation multi-appareils et traitement des conflits en conditions réseau.
- Tests fonctionnels réels IndexedDB / sauvegardes / import 2.4.1 / impression / photos / formulaires sur Chrome, Edge et Android WebView.
- Contrôle d'intégrité avancé, restauration transactionnelle et gestion des volumes Cloud supérieurs à la limite actuelle de 440 Ko par snapshot.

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
