const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

const transport = nodemailer.createTransport({
    service: "Gmail",
    auth: {
        user: process.env.gmail_email,
        pass: process.env.gmail_password,
    },
});


router.post('/send-email', (req, res, next) => {
    let { firstName,familyName, email, message, number } = req.body;
    const receivers = ['<<sm.zamama@gmail.com>>']

    receivers.forEach((el) => {
        transport.sendMail({
            from: `${firstName} || La rochelle website`,
            to: el,
            subject: "Nouveau message client depuis votre site la-rochelle-optique.com 🕶",
            text: `${message}`,
            html: `
        <h2>Bonjour,</h2>
        <h3>Vous venez de recevoir un message en provenance de :  ${firstName} ${familyName}.</h3>
        <br />
        <h3>Message :</h3>
        <p>${message}</p>
        <br />
        
        <h3>Numéro du client:  ${number}</h3>
        <h3>Vous pouvez répondre à ce message: ${email}</h3>
        `,
        })
            .then(info => res.json(info))
            .catch(error => console.log(error));
    })

});


module.exports = router;