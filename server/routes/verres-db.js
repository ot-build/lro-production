const express = require('express');
const router = express.Router();


const Verres = require("../models/verres-model.js");

var Airtable = require('airtable');
Airtable.configure({
  endpointUrl: 'https://api.airtable.com',
  apiKey: 'keyg8mkrsvsi8PlAm'
});
var base = Airtable.base('appzRiVjWIYGdc2bz');


const cloudinary = require('cloudinary').v2;
cloudinary.config({
  cloud_name: 'debowupso',
  api_key: '764278162279863',
  api_secret: '_yN_0HjEmxhEqyxjXT3y9XTQU7E'
});

// Function to upload the image to Cloudinary and retrieve its URL
const uploadImageToCloudinary = async (imageUrl) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(imageUrl, { folder: 'Assets LRO' }, (error, result) => {
      if (error) return resolve([{ url: "" }]);
      resolve([{ url: result.secure_url }]);
    });
  });
};

async function fetchRecords() {
  try {
    let records = [];
    await base('Page verres & traitements Essilor (card)').select({
      // maxRecords: 10,
      view: "Grid view"
    }).eachPage((pageRecords, fetchNextPage) => {
      records = records.concat(pageRecords);
      fetchNextPage();
    });

    for (const record of records) {

      const Nom = record.get('Name');
      const Categorie = record.get('Catégorie');
      const GammeVerre = record.get('Gamme');
      const MarqueVerre = record.get('Marque');
      const HeadLineVerreCard = record.get('Headline');
      const TextVerreCard = record.get('Text description');

      const ImageLogo = await uploadImageToCloudinary(record.get('Image logo card')[0].url);

      Verres.create({ Nom, Categorie, ImageLogo, GammeVerre, MarqueVerre, HeadLineVerreCard, TextVerreCard })
        .then(console.log("created element in the database", Nom)
        )
        .catch(err => next(err));
    }
  } catch (error) {
    console.error(error);
  }
}


// fetchRecords();




router.get("/verres", (req, res, next) => {
  Verres.find()
    .then(response => {
      res.json(response);
    })
    .catch(err => next(err))
});




module.exports = router;