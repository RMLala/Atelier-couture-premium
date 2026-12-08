# Atelier Mada Premium 3.0.0 — État de réalisation

## Périmètre de la branche

Cette branche reconstruit et étend la version 3.0.0 depuis la base 2.4.1. Elle reste isolée de `main`; la PR #2 est une PR de travail et ne doit pas être fusionnée avant validation fonctionnelle et tests sur appareils.

## Fonctions intégrées

### Socle commun et profil A
- Application HTML standalone responsive, navigation desktop/mobile, thème clair/sombre et bascule Français / Malagasy.
- Stockage local IndexedDB, données métier local-first, photos compressées, logo et mentions NIF / STAT / RCS / TVA facultatives.
- Clients, historique, commandes sur mesure et prêt-à-porter, paiements multiples, soldes, essayages, mensurations et modèles personnalisables.
- Devis DEV, reçus REC, factures FAC et bons de commande fournisseurs BC avec numérotation annuelle.
- Catalogue, coûts et marges estimatives, stock, réservations, prélèvements réels, pertes et prévention de la double consommation.
- Caisse, dépenses catégorisées, clôtures journalières, fournisseurs, achats, paiements partiels et dettes.
- Rappels WhatsApp / SMS préremplis; l’envoi reste effectué par l’application externe après validation de l’utilisateur.
- Annulation avec motif et remboursement plafonné; retouches après livraison; paiements de retouches distincts.
- Sauvegardes locales automatiques conservant aussi les médias, export JSON complet, partage / enregistrement Google Drive via le sélecteur de documents Android, import en remplacement ou fusion, migration des données 2.4.1.
- Synchronisation AppForge allégée : exclusion des URI d’images, conservation des médias locaux lors d’une restauration Cloud sur le même appareil; les images ne sont pas synchronisées entre appareils.

### Extensions de profils B et C
- Sélecteur de profil A / B / C dans Paramètres; changement de profil sans suppression des données existantes.
- Profil B : fiches du personnel, type de rémunération, calcul de paie à la pièce / au jour par quantité × tarif, avances, déduction d’avances, règlement et sorties de caisse.
- Profil B : inventaire des équipements, historique des maintenances, prestataire, coûts, prochaine échéance et sortie de caisse.
- Profil B/C : planning des tâches de production avec commande, date, responsable, priorité et états.
- Profil C : tableau d’analyses alimenté par les commandes, encaissements, dépenses et dettes fournisseurs; classement des commandes.
- Profil C : configuration de rôle local indicatif (Responsable, Production, Comptabilité, Lecture seule).

### Documents fournisseurs, avoirs et garanties
- Réception BC partielle ou totale par ligne; contrôle des quantités restantes; entrée de stock sur quantités réellement reçues.
- Création d’achats associés aux réceptions, allocation du paiement reçu aux achats, sortie de caisse limitée au montant payé et calcul de dette restante par fournisseur.
- Émission d’avoirs AVO avec numéro annuel, motif, lien à la commande, réduction du solde client et réimpression.
- Remboursement partiel ou total lié à l’avoir, plafonné aux encaissements nets et enregistré comme sortie de caisse.
- Retouches sous garantie : génération d’un document de garantie GAR avec date d’intervention, échéance facultative et observations.

### Démarrage, sauvegardes et contrôles
- Assistant de premier démarrage pour nom d’atelier, téléphone, profil et langue.
- Contrôle d’intégrité des identifiants et des références entre clients, commandes, fournisseurs, achats, avoirs, équipements et maintenance.
- Normalisation des nouvelles collections lors du chargement, de l’import, de la restauration locale et de la synchronisation AppForge.
- Étape QA automatisée ajoutée au workflow Android : parité HTML / asset Android, syntaxe JavaScript embarqué, présence des modules attendus et cible Android API 29.

## Règles AppForge conservées

- Identifiant produit : `ATELIERCOUTUREPREMIUM`.
- Worker : `https://appforge-license-api.lalainaadclick.workers.dev`.
- SDK et clés locales existantes repris de la version 2.4.1; aucune activation, aucun essai et aucun statut de licence simulés pendant le développement.
- Une validation réelle avec la licence déjà détenue par l’utilisateur reste nécessaire sur appareil et navigateur. La synchronisation multi-appareils et la résolution de conflits doivent être testées avec les données réelles du compte.

## Limites non levées — ne pas déclarer « terminé » sans ces validations

1. **Sécurité multi-utilisateur** : les rôles du profil C sont des préférences d’interface locales, pas une authentification ni un contrôle d’accès sécurisé. Les données de paie nécessitent un backend, des comptes et des permissions côté serveur pour être protégées.
2. **Paie réglementaire** : le calcul à la pièce / au jour et les avances sont opérationnels comme suivi de gestion; bulletins légaux, cotisations, IRSA, CNAPS, OSTIE, contrats et validation comptable ne sont pas implémentés.
3. **Cloud volumineux et médias** : les URI d’images intégrées (photos clients, commandes, essayages, logo) sont désormais exclues du snapshot AppForge. Les données métier textuelles continuent à être synchronisées. Lors d’une restauration Cloud sur le même appareil, les images locales correspondantes sont conservées par identifiant; sur un nouvel appareil, elles ne sont pas récupérées par le Cloud. La sauvegarde complète JSON inclut les images et peut être enregistrée dans Google Drive via le sélecteur Android « Créer un document » (limite de 25 Mo dans l’APK) ou partagée via Web Share dans un navigateur compatible. Au-delà de 25 Mo sur Android, l’application télécharge le fichier pour un téléversement manuel. Les données métier non-image restent soumises à la limite de 440 Ko du snapshot; un mécanisme de découpage / transfert multi-parties reste à développer si ce volume est dépassé.
4. **Tests réels** : le workflow CI peut valider la syntaxe, la parité des fichiers et le build Android signé; il ne remplace pas les essais interactifs IndexedDB, formulaires, photos, impression, import / restauration, réception BC, paie et avoirs dans Chrome, Edge et Android WebView.
5. **AppForge sur appareil** : activation / réactivation avec la licence existante, révocation, renouvellement, statut d’expiration, droits Cloud, synchronisation multi-appareils et conflits doivent être vérifiés avec le compte et les appareils de l’utilisateur.
6. **Restauration et intégrité avancées** : le contrôle actuel signale les anomalies sans correction automatique. Une procédure de réparation guidée et une validation métier exhaustive des snapshots importés restent nécessaires.
7. **Personnalisation documentaire** : les mentions facultatives sont présentes, mais la configuration complète des clauses, signatures, conditions commerciales et modèles d’impression n’est pas encore finalisée.

## Sécurité et données

- Aucun secret, clé API, mot de passe ou fichier de signature n’est inclus dans le HTML ou les archives source.
- Les données métier locales sont conservées dans IndexedDB.
- Les exports JSON sont en clair et doivent être stockés dans un emplacement protégé.
- Les rôles locaux ne doivent jamais être présentés comme une authentification sécurisée.
- Aucune synchronisation Cloud ne doit être annoncée comme opérationnelle tant que le Worker et les droits de la licence n’ont pas été testés sur l’appareil.

## État des validations

- La branche inclut désormais une étape de validation statique Node.js et la compilation Android Release API 29 signée.
- Le résultat CI de la dernière révision doit être consulté avant toute livraison.
- Aucun test réel sur le terminal de l’utilisateur n’a été effectué dans cet environnement.
