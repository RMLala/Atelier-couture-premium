# Atelier Couture Premium 3.0.4

Application HTML autonome pour atelier de couture : ouvrir `index.html` dans Chrome ou Edge. L’application Android embarque exactement le même fichier dans `app/src/main/assets/index.html`.

## Correctifs d’audit 3.0.4
- Version visible, fiche À propos et métadonnées de sauvegarde alignées sur 3.0.4 / schéma de sauvegarde 5.
- Confirmations de suppression intégrées à l’interface, sans boîte native du navigateur.
- Profil A/B/C affiché dynamiquement dans la navigation; les menus B/C sont conservés selon le profil choisi.
- Build Android versionCode 304, versionName 3.0.4, minSdk 23 et targetSdk API 29.

## Fonctions métier déjà intégrées en 3.0.3
- Clients, mensurations personnalisables, essayages, commandes et suivi de production.
- Catalogue et modèles avec coûts/marges, matières atelier et réservations.
- Matières fournies par le client, avances dédiées à l’achat, dépenses et remboursements distincts des acomptes de confection.
- Fournisseurs, achats, dettes, caisse, équipe, paie à la pièce/au jour, équipements et maintenance.
- Photos de commande compressées, logo atelier, sauvegarde JSON complète avec médias, sauvegardes locales et synchronisation Cloud sous réserve d’une licence active.
- Profils A/B/C, français/malgache, Ariary et thèmes visuels.

## Limites à ne pas confondre avec une validation
- Les rôles sont locaux et ne remplacent pas une authentification serveur.
- Le moteur de paie n’est pas un moteur réglementaire CNAPS/OSTIE/IRSA.
- Le Cloud dépend du statut réel de la licence et des limites de taille du Worker.
- Les tests CI et statiques ne remplacent pas les essais de bout en bout sur téléphone et navigateur de l’utilisateur.
