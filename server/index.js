require('intersection-observer');
require('dotenv').config();

var compression = require('compression')
const cors = require("cors");
const express = require('express')
const next = require('next')
const bodyParser = require('body-parser')
const PORT = process.env.PORT || 3000
const dev = process.env.NODE_DEV !== 'production'
const mongoose = require('mongoose')

const nextApp = next({ dev })

const handle = nextApp.getRequestHandler() //part of next config

var sslRedirect = require('heroku-ssl-redirect');

// const sitemap = require('nextjs-sitemap-generator');
// sitemap({
//     baseUrl: 'https://www.larochelle-optique.com',
//     ignoredPaths: ['admin'],
//     pagesDirectory: "/home/zamama/code/projects/NEXT/la-rochelle-optique/pages",
//     targetDirectory: 'static/'
// });

nextApp.prepare().then(() => {
    // express code here
    const app = express()

    app.use(compression());

    app.use(sslRedirect());

    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));

    // app.use(cors())

    app.use(cors({
        //allow other domains/origins to send cookies
        credentials: true,
        // this is the domain we want cookies from (our React App)
        origin: ["http://localhost:3000", "https://www.larochelle-optique.com"]
    }));

    mongoose
        .connect(process.env.MONGODB_URI, { useNewUrlParser: true })
        .then(x => {
            console.log(`Connected to Mongo! Database name: "${x.connections[0].name}"`)
        })
        .catch(err => {
            console.error('Error connecting to mongo', err)
        });


    // app.use('/api', require('./routes/lunettes-db'));
    // app.use('/api', require('./routes/verres-db'));
    // app.use('/api', require('./routes/marques-db'));
    // app.use('/api', require('./routes/lunettes-outlet-db'));
    // app.use('/api', require('./routes/send-email'));
    // app.use('/api', require('./routes/sitemap'));

    app.use(express.static('static'));

    app.get('/sitemap.xml', function (req, res) {
        res.sendFile('sitemap.xml');
    });

    app.get('/marques-details/:product_id', (req, res) => {
        return nextApp.render(req, res, '/marques-details', { product_id: req.params.product_id })
    })

    app.get('/lunettes-details/:product_id', (req, res) => {
        return nextApp.render(req, res, '/lunettes-details', { product_id: req.params.product_id })
    })

    app.get('/lunettes-details-outlet/:product_id', (req, res) => {
        return nextApp.render(req, res, '/lunettes-details-outlet', { product_id: req.params.product_id })
    })

    app.get('/blog-details/:article_uid', (req, res) => {
        return nextApp.render(req, res, '/blog-details', { product_id: req.params.article_uid })
    })

    app.get('/lunettes-genre-mobile/:type', (req, res) => {
        return nextApp.render(req, res, '/lunettes-genre-mobile', { type: req.params.type })
    })

    app.get('/lunettes-genre/:type', (req, res) => {
        return nextApp.render(req, res, '/lunettes-genre', { type: req.params.type })
    })

    app.get('*', (req, res) => {
        return handle(req, res) // for all the react stuff
    })

    app.listen(PORT, err => {
        if (err) throw err;
        console.log(`ready at http://localhost:${PORT}`)
    })
})

