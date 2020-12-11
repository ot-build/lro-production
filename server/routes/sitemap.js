const express = require('express');
const router = express.Router();
var fs = require("fs");

const Montures = require("../models/montures-model.js");
const convert = require('xml-js');
const options = { compact: true, ignoreComment: true, spaces: 4 };

var today = new Date();
var dd = String(today.getDate()).padStart(2, '0');
var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
var yyyy = today.getFullYear();

today = yyyy + '-' + mm + '-' + dd;


router.get("/update-sitemap", (req, res, next) => {
    const saveNewSitemap = (xmltext) => {
        fs.writeFile('/home/zamama/code/projects/NEXT/la-rochelle-optique/static/sitemap.xml', xmltext, (err) => {
            if (err) {
                return console.log(err);
            }
        });
    }

    const createSitemapFile = (list) => {
        const finalXML = convert.json2xml(list, options); // to convert json text to xml text
        saveNewSitemap(finalXML);
    }

    Montures.find()
        .then(response => {
            const Urls = response.map(el => {
                return (
                    {
                        loc:
                        {
                            _text:
                                `https://www.larochelle-optique.com/lunettes-details?product_id=${el._id}`
                        },
                        lastmod: { _text: today }
                    })
            })

            fs.readFile('/home/zamama/code/projects/NEXT/la-rochelle-optique/static/sitemap.xml', (err, data) => {
                if (data) {
                    const existingSitemapList = JSON.parse(convert.xml2json(data, options));
                    existingSitemapList.urlset.url.push(...Urls)
                    createSitemapFile(existingSitemapList)
                }
            });

        })
});





module.exports = router;
