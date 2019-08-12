const mongoose = require("mongoose");

const Schema = mongoose.Schema;


const verresSchema = new Schema({
  // document structure & rules
  Nom: { type: String, unique: true },
  Categorie: { type: String },
  ImageLogo: { type: Object },
  GammeVerre: { type: String },
  MarqueVerre: { type: String },
  HeadLineVerreCard: { type: String },
  TextVerreCard: { type: String },

}, {
    // additional settings for Schema constructor function (class)
    timestamps: true,
  });


const Verres = mongoose.model("Verres", verresSchema);


module.exports = Verres;