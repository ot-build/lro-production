const mongoose = require("mongoose");

const Schema = mongoose.Schema;


const monturesSchema = new Schema({
  // document structure & rules
  Reference: { type: String },
  Genre: [String],
  Forme: [String],
  Couleur: [String],
  AutreCouleur: [String],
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


const Montures = mongoose.model("Montures", monturesSchema);


module.exports = Montures;