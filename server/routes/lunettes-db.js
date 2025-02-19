// var Airtable = require('airtable');
// var base = new Airtable({apiKey: 'keyg8mkrsvsi8PlAm'}).base('appccYjsL8mO03dxE');
const express = require('express');
const router = express.Router();
const Montures = require("../models/montures-model.js");

// var Airtable = require('airtable');
// Airtable.configure({
//   endpointUrl: 'https://api.airtable.com',
//   apiKey: 'keyg8mkrsvsi8PlAm'
// });
// var base = Airtable.base('appzRiVjWIYGdc2bz');

// const cloudinary = require('cloudinary').v2;
// cloudinary.config({
//   cloud_name: 'debowupso',
//   api_key: '764278162279863',
//   api_secret: '_yN_0HjEmxhEqyxjXT3y9XTQU7E'
// });


// // Function to upload the image to Cloudinary and retrieve its URL
// const uploadImageToCloudinary = async (imageUrl) => {
//   return new Promise((resolve, reject) => {
//     cloudinary.uploader.upload(imageUrl, { folder: 'Assets LRO' }, (error, result) => {
//       if (error) return resolve([{ url: "" }]);
//       resolve([{ url: result.secure_url }]);
//     });
//   });
// };

// async function fetchRecords() {
//   try {
//     let records = [];
//     await base('Page montures Détail').select({
//       // maxRecords: 10,
//       view: "All"
//     }).eachPage((pageRecords, fetchNextPage) => {
//       records = records.concat(pageRecords);
//       fetchNextPage();
//     });

//     for (const record of records) {

//       const Reference = record.get('Référence');
//       const Genre = record.get('Genre');
//       const Forme = record.get('Forme');
//       const Couleur = record.get('Couleur monture');
//       const Materiau = record.get('Matériau');
//       const Style = record.get('Style monture');
//       const Categorie = record.get('Catégorie');
//       const Marque = record.get('Marque');
//       const NumeroMarque = record.get('Numéro marque');
//       const AutreCouleur = record.get('Autres couleurs disponibles');


//       let Photo = record.get('Photo page lunettes')[0] && await uploadImageToCloudinary(record.get('Photo page lunettes')[0].url);
//       let PhotoLarge = record.get('Photo page produit')[0] && await uploadImageToCloudinary(record.get('Photo page produit')[0].url);
//       const PhotoLargeMobile = record.get('Photo page produit mobile') && await uploadImageToCloudinary(record.get('Photo page produit mobile')[0].url)

//       Montures.create({ AutreCouleur, PhotoLargeMobile, Reference, Genre, Forme, Couleur, Materiau, Style, Categorie, Photo, PhotoLarge, Marque, NumeroMarque })
//         .then(console.log("created element in the database", Reference))
//         .catch(err => next(err));

//     }
//   } catch (error) {
//     console.error(error);
//   }
// }

// fetchRecords();

// base('Page montures Détail').select({
//   // Selecting the first 3 records in Grid view:
//   maxRecords: 400,
//   view: "All"
// }).eachPage(function page(records, fetchNextPage) {
//   // This function (`page`) will get called for each page of records.

//   records.forEach(function (record) {
//     // console.log('Retrieved', record.get('Référence'));
//     // console.log(record.get('Style monture'));
//     const Reference = record.get('Référence');
//     const Genre = record.get('Genre');
//     const Forme = record.get('Forme');
//     const Couleur = record.get('Couleur monture');
//     const Materiau = record.get('Matériau');
//     const Style = record.get('Style');
//     const Categorie = record.get('Catégorie');
//     const Marque = record.get('Marque');
//     const NumeroMarque = record.get('Numéro marque');

//     const AutreCouleur = record.get('Autres couleurs disponibles');

//     const Photo = record.get('Photo page lunettes');
//     const PhotoLarge = record.get('Photo page produit');
//     const PhotoLargeMobile = record.get('Photo page produit mobile');

//     // Montures.create({ AutreCouleur, PhotoLargeMobile, Reference, Genre, Forme, Couleur, Materiau, Style, Categorie, Photo, PhotoLarge, Marque, NumeroMarque })
//     //   .then(console.log("created element in the database")
//     //   )
//     //   .catch(err => next(err));

//   });

//   // To fetch the next page of records, call `fetchNextPage`.
//   // If there are more records, `page` will get called again.
//   // If there are no more records, `done` will get called.
//   fetchNextPage();


// }, function done(err) {
//   if (err) { console.error(err); return; }
// });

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