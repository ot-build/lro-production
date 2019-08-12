// var Airtable = require('airtable');
// var base = new Airtable({apiKey: 'keyg8mkrsvsi8PlAm'}).base('appccYjsL8mO03dxE');
const express = require('express');
const router = express.Router();

//up to date now


const Verres = require("../models/verres-model.js");

var Airtable = require('airtable');
Airtable.configure({
  endpointUrl: 'https://api.airtable.com',
  apiKey: 'keyg8mkrsvsi8PlAm'
});
var base = Airtable.base('appzRiVjWIYGdc2bz');


base('Page verres & traitements Essilor (card)').select({
  // Selecting the first 3 records in Grid view:
  maxRecords: 18,
  view: "Grid view"
}).eachPage(function page(records, fetchNextPage) {
  // This function (`page`) will get called for each page of records.

  records.forEach(function (record) {


    const Nom = record.get('Name');
    const Categorie = record.get('Catégorie');
    const ImageLogo = record.get('Image logo card');
    const GammeVerre = record.get('Gamme');
    const MarqueVerre = record.get('Marque');
    const HeadLineVerreCard = record.get('Headline');
    const TextVerreCard = record.get('Text description');



    // Verres.create({ Nom ,Categorie ,ImageLogo ,GammeVerre ,MarqueVerre ,HeadLineVerreCard ,TextVerreCard  })
    // .then(console.log("created element in the database")
    // )
    // .catch(err => next(err));



  });

  // To fetch the next page of records, call `fetchNextPage`.
  // If there are more records, `page` will get called again.
  // If there are no more records, `done` will get called.
  fetchNextPage();


}, function done(err) {
  if (err) { console.error(err); return; }
});




router.get("/verres", (req, res, next) => {
  Verres.find()
    .then(response => {
      res.json(response);
    })
    .catch(err => next(err))
});




module.exports = router;