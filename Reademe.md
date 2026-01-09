Parking Management System
 Description

Ce projet est une application web de gestion de parking développée avec Vue.js 3, Bootstrap 5 et JavaScript.
Elle permet de gérer les véhicules, les places de stationnement, et de calculer automatiquement le prix à payer selon le type de véhicule et la durée de stationnement.

Les données sont sauvegardées localement grâce au LocalStorage du navigateur.

 Technologies utilisées

HTML5

CSS

JavaScript (Vue.js 3)

Bootstrap 

Font Awesome

LocalStorage

 Fonctionnalités

Ajouter un véhicule (immatriculation + type)

Attribution automatique d’une place disponible (A1 → A12)

Affichage du nombre de places libres et occupées

Calcul automatique du prix du stationnement

Affichage du paiement dans une fenêtre modale (Bootstrap)

Sauvegarde automatique des données (LocalStorage)

Interface simple, moderne et responsive

 Types de véhicules et tarifs
Type	Tarif
Voiture	5 DH / heure
Moto	3 DH / heure
Camion	10 DH / heure
 Structure du projet
parking-system/
│── index.html
│── style.css
│── script.js
│── image.png
│── README.md

     Utilisation

Ouvrir le fichier index.html dans un navigateur

Ajouter un véhicule avec son immatriculation

Une place libre est attribuée automatiquement

Cliquer sur Sortie pour calculer le prix

Le prix s’affiche dans une fenêtre de paiement

 Réinitialisation des données

Pour supprimer toutes les données enregistrées :

localStorage.clear();


Ou depuis le navigateur :
F12 → Application → Local Storage → Clear


Auteur

Réalisé par nouhayla machkouri
Dans le cadre d’un projet d’apprentissage en développement web.

