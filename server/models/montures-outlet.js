const mongoose = require("mongoose");

const Schema = mongoose.Schema;


const MonturesOutletSchema = new Schema({
    // document structure & rules
    Reference: { type: String, unique: true },
    Genre: [String],
    Forme: [String],
    Couleur: [String],
    Materiau: [String],
    Style: [String],
    Categorie: [String],
    Photo: { type: Object },
    PhotoLarge: { type: Object },
    PhotoLargeMobile: { type: Object },
    Marque: { type: Object },
    NumeroMarque: { type: Number }
}, {
        // additional settings for Schema constructor function (class)
        timestamps: true,
    });


const MonturesOutlet = mongoose.model("MonturesOutlet", MonturesOutletSchema);


module.exports = MonturesOutlet;