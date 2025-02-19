// var Airtable = require('airtable');
// var base = new Airtable({apiKey: 'keyg8mkrsvsi8PlAm'}).base('appccYjsL8mO03dxE');
const express = require('express');
const router = express.Router();

const Marques = require("../models/marques-model.js");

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


// base('Page marque détail').select({
//   // Selecting the first 3 records in Grid view:
//   maxRecords: 30,
//   view: "Grid view"
// }).eachPage(function page(records, fetchNextPage) {
//   // This function (`page`) will get called for each page of records.

//   records.forEach(function (record) {
//     const Nom = record.get('Nom de la marque')
//     const Numero = record.get('Numéro')
//     const ImageSelection = record.get('Image marque sélection')
//     const ImageSelectionMobile = record.get('Image marque sélection mobile')
//     const ImageMarqueThumbnail = record.get('Image marques thumbnail')
//     const ImageMarqueThumbnailMobile = record.get('Image marques thumbnail Mobile')
//     const HeaderTitle = record.get('Header Title')
//     const FullWidthImage = record.get('Header Full width Image mobile')
//     const FullWidthImageMobile = record.get('Header Full width Image')
//     const LeftImage = record.get('Left image')
//     const LeftImageMobile = record.get('Left image mobile')
//     const RightTextHeadline = record.get('Right text Headline')
//     const RightTextParagraph = record.get('Right text paragraph')
//     const Quote = record.get('Quote')
//     const QuoteLegend = record.get('Quote legend')
//     const BannerImage = record.get('Banner Image')
//     const BannerImageMobile = record.get('Banner Image mobile')
//     const BannerHeadline = record.get('Banner headline')
//     const BannerParagraph = record.get('Banner paragraph')

//     const LastSectionImage = record.get('Last section left image')
//     const LastSectionImageMobile = record.get('Last section image mobile')
//     const LastSectionText = record.get('Last section text')
//     const LastSectionButton = record.get('Last section button')
//     const LastSectionButtonHref = record.get('Last section button href')



//     // Marques.create({
//     //   Nom, Numero, ImageSelection, ImageSelectionMobile,
//     //   ImageMarqueThumbnail, ImageMarqueThumbnailMobile, HeaderTitle,
//     //   FullWidthImage, FullWidthImageMobile, LeftImage, LeftImageMobile,
//     //   RightTextHeadline, RightTextParagraph, Quote, QuoteLegend, BannerImage,
//     //   BannerImageMobile, BannerHeadline, BannerParagraph,
//     //   LastSectionImage, LastSectionImageMobile, LastSectionText, LastSectionButton, LastSectionButtonHref,
//     // })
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


// async function fetchRecords() {
//   try {
//     let records = [];
//     await base('Page marque détail').select({
//       // maxRecords: 10,
//       view: "Grid view"
//     }).eachPage((pageRecords, fetchNextPage) => {
//       records = records.concat(pageRecords);
//       fetchNextPage();
//     });

//     for (const record of records) {
//       const Nom = record.get('Nom de la marque')
//       const Numero = record.get('Numéro')
//       const HeaderTitle = record.get('Header Title')
//       const RightTextHeadline = record.get('Right text Headline')
//       const RightTextParagraph = record.get('Right text paragraph')
//       const Quote = record.get('Quote')
//       const QuoteLegend = record.get('Quote legend')
//       const BannerHeadline = record.get('Banner headline')
//       const BannerParagraph = record.get('Banner paragraph')
//       const LastSectionText = record.get('Last section text')
//       const LastSectionButton = record.get('Last section button')
//       const LastSectionButtonHref = record.get('Last section button href')

//       const ImageSelection = record.get('Image marque sélection') && await uploadImageToCloudinary(record.get('Image marque sélection')[0].url)
//       const ImageSelectionMobile = record.get('Image marque sélection mobile') && await uploadImageToCloudinary(record.get('Image marque sélection mobile')[0].url)
//       const ImageMarqueThumbnail = record.get('Image marques thumbnail') && await uploadImageToCloudinary(record.get('Image marques thumbnail')[0].url)
//       const ImageMarqueThumbnailMobile = record.get('Image marques thumbnail Mobile') && await uploadImageToCloudinary(record.get('Image marques thumbnail Mobile')[0].url)
//       const FullWidthImage = record.get('Header Full width Image mobile') && await uploadImageToCloudinary(record.get('Header Full width Image mobile')[0].url)
//       const FullWidthImageMobile = record.get('Header Full width Image') && await uploadImageToCloudinary(record.get('Header Full width Image')[0].url)
//       const LeftImage = record.get('Left image') && await uploadImageToCloudinary(record.get('Left image')[0].url)
//       const LeftImageMobile = record.get('Left image mobile') && await uploadImageToCloudinary(record.get('Left image mobile')[0].url)
//       const BannerImage = record.get('Banner Image') && await uploadImageToCloudinary(record.get('Banner Image')[0].url)
//       const BannerImageMobile = record.get('Banner Image mobile') && await uploadImageToCloudinary(record.get('Banner Image mobile')[0].url)
//       const LastSectionImage = record.get('Last section left image') && await uploadImageToCloudinary(record.get('Last section left image')[0].url)
//       const LastSectionImageMobile = record.get('Last section image mobile') && await uploadImageToCloudinary(record.get('Last section image mobile')[0].url)

//       Marques.create({
//         Nom, Numero, ImageSelection, ImageSelectionMobile,
//         ImageMarqueThumbnail, ImageMarqueThumbnailMobile, HeaderTitle,
//         FullWidthImage, FullWidthImageMobile, LeftImage, LeftImageMobile,
//         RightTextHeadline, RightTextParagraph, Quote, QuoteLegend, BannerImage,
//         BannerImageMobile, BannerHeadline, BannerParagraph,
//         LastSectionImage, LastSectionImageMobile, LastSectionText, LastSectionButton, LastSectionButtonHref,
//       })
//         .then(console.log("created element in the database"))
//         .catch(err => next(err));



//     }
//   } catch (error) {
//     console.error(error);
//   }
// }

// fetchRecords()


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

