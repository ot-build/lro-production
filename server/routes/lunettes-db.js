// var Airtable = require('airtable');
// var base = new Airtable({apiKey: 'keyg8mkrsvsi8PlAm'}).base('appccYjsL8mO03dxE');
const express = require('express');
const router = express.Router();

const Montures = require("../models/montures-model.js");

var Airtable = require('airtable');
Airtable.configure({
  endpointUrl: 'https://api.airtable.com',
  apiKey: 'keyg8mkrsvsi8PlAm'
});
var base = Airtable.base('appzRiVjWIYGdc2bz');

base('Page montures Détail').select({
  // Selecting the first 3 records in Grid view:
  maxRecords: 300,
  view: "Grid view"
}).eachPage(function page(records, fetchNextPage) {
  // This function (`page`) will get called for each page of records.

  records.forEach(function (record) {
    // console.log('Retrieved', record.get('Référence'));
    // console.log(record.get('Style monture'));
    const Reference = record.get('Référence');
    const Genre = record.get('Genre');
    const Forme = record.get('Forme');
    const Couleur = record.get('Couleur monture');
    const AutreCouleur = record.get('Autres couleurs disponibles');
    const Materiau = record.get('Matériau');
    const Style = record.get('Style monture');
    const Categorie = record.get('Catégorie');
    const Photo = record.get('Photo page lunettes');
    const PhotoLarge = record.get('Photo page produit');
    const PhotoLargeMobile = record.get('Photo page produit mobile');
    const Marque = record.get('Marque');
    const NumeroMarque = record.get('Numéro marque');


    // Montures.create({ AutreCouleur, PhotoLargeMobile, Reference, Genre, Forme, Couleur, Materiau, Style, Categorie, Photo, PhotoLarge, Marque, NumeroMarque })
    //   .then(console.log("created element in the database")
    //   )
    //   .catch(err => next(err));

  });

  // To fetch the next page of records, call `fetchNextPage`.
  // If there are more records, `page` will get called again.
  // If there are no more records, `done` will get called.
  fetchNextPage();


}, function done(err) {
  if (err) { console.error(err); return; }
});


router.get("/lunettes", (req, res, next) => {
  Montures.find()
    .then(response => {
      res.json(response);
    })
    .catch(err => next(err))
});


router.get("/lunettes/:id", (req, res, next) => {
  let { id } = req.params;
  Montures.findById(id)
    .then(response => {
      res.json(response);
    })
    .catch(err => next(err))

});

router.get("/remove-lunettes", (req, res, next) => {
  Montures.remove()
    .then(response => {
      console.log("removed lunettes")
    })
    .catch(err => next(err))

});

module.exports = router;