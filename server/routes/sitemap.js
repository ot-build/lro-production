const express = require('express');
const router = express.Router();
var fs = require("fs");

const Montures = require("../models/montures-model.js");
const convert = require('xml-js');
const options = { compact: true, ignoreComment: true, spaces: 4 };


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
                                `https://la-rochelle-optique-production.herokuapp.com/lunettes-details?product_id=${el._id}`
                        },
                        lastmod: { _text: '2019-11-04' }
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
