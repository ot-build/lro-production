// var Airtable = require('airtable');
// var base = new Airtable({apiKey: 'keyg8mkrsvsi8PlAm'}).base('appccYjsL8mO03dxE');
const express = require('express');
const router = express.Router();

const Marques = require("../models/marques-model.js");

var Airtable = require('airtable');
Airtable.configure({
  endpointUrl: 'https://api.airtable.com',
  apiKey: 'keyg8mkrsvsi8PlAm'
});
var base = Airtable.base('appzRiVjWIYGdc2bz');

base('Page marque détail').select({
  // Selecting the first 3 records in Grid view:
  maxRecords: 30,
  view: "Grid view"
}).eachPage(function page(records, fetchNextPage) {
  // This function (`page`) will get called for each page of records.

  records.forEach(function (record) {
    const Nom = record.get('Nom de la marque')
    const Numero = record.get('Numéro')
    const ImageSelection = record.get('Image marque sélection')
    const ImageSelectionMobile = record.get('Image marque sélection mobile')
    const ImageMarqueThumbnail = record.get('Image marques thumbnail')
    const ImageMarqueThumbnailMobile = record.get('Image marques thumbnail Mobile')
    const HeaderTitle = record.get('Header Title')
    const FullWidthImage = record.get('Header Full width Image mobile')
    const FullWidthImageMobile = record.get('Header Full width Image')
    const LeftImage = record.get('Left image')
    const LeftImageMobile = record.get('Left image mobile')
    const RightTextHeadline = record.get('Right text Headline')
    const RightTextParagraph = record.get('Right text paragraph')
    const Quote = record.get('Quote')
    const QuoteLegend = record.get('Quote legend')
    const BannerImage = record.get('Banner Image')
    const BannerImageMobile = record.get('Banner Image mobile')
    const BannerHeadline = record.get('Banner headline')
    const BannerParagraph = record.get('Banner paragraph')

    const LastSectionImage = record.get('Last section left image')
    const LastSectionImageMobile = record.get('Last section image mobile')
    const LastSectionText = record.get('Last section text')
    const LastSectionButton = record.get('Last section button')
    const LastSectionButtonHref = record.get('Last section button href')



    // Marques.create({
    //   Nom, Numero, ImageSelection, ImageSelectionMobile,
    //   ImageMarqueThumbnail, ImageMarqueThumbnailMobile, HeaderTitle,
    //   FullWidthImage, FullWidthImageMobile, LeftImage, LeftImageMobile,
    //   RightTextHeadline, RightTextParagraph, Quote, QuoteLegend, BannerImage,
    //   BannerImageMobile, BannerHeadline, BannerParagraph,
    //   LastSectionImage, LastSectionImageMobile, LastSectionText, LastSectionButton, LastSectionButtonHref,
    // })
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



router.get("/marques", (req, res, next) => {
  Marques.find()
    .then(response => {
      const selection = response.filter(el => {
        return el.ImageSelection
      })
      res.json(selection);
    })
    .catch(err => next(err))
});

router.get("/all-marques", (req, res, next) => {
  Marques.find()
    .then(response => {
      const allMarques = response.filter(el => {
        return !el.ImageSelection
      })
      const sorted = allMarques.sort(function (a, b) {
        return a.Numero - b.Numero
      })
      res.json(sorted);
    })
    .catch(err => next(err))
});


router.get("/marques/:id", (req, res, next) => {
  let { id } = req.params;
  Marques.find({ Numero: id })
    .then(response => {
      res.json(response);
    })
    .catch(err => next(err))

});

router.get("/remove-marques", (req, res, next) => {
  Marques.remove()
    .then(response => {
      console.log("removed marques")
    })
    .catch(err => next(err))

});


module.exports = router;

