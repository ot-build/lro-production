const mongoose = require("mongoose");

const Schema = mongoose.Schema;


const marquesSchema = new Schema({
  // document structure & rules
  Nom: { type: String, unique: true },
  Numero: { type: Number, unique: true },
  ImageSelection: { type: Object },
  ImageSelectionMobile: { type: Object },
  ImageMarqueThumbnail: { type: Object },
  ImageMarqueThumbnailMobile: { type: Object },
  HeaderTitle: { type: String },
  FullWidthImageMobile: { type: Object },
  FullWidthImage: { type: Object },
  LeftImage: { type: Object },
  LeftImageMobile: { type: Object },
  RightTextHeadline: { type: String },
  RightTextParagraph: { type: String },
  Quote: { type: String },
  QuoteLegend: { type: String },
  BannerImage: { type: Object },
  BannerImageMobile: { type: Object },
  BannerHeadline: { type: String },
  BannerParagraph: { type: String },
  LastSectionImage: { type: Object },
  LastSectionImageMobile: { type: Object },
  LastSectionText: { type: String },
  LastSectionButton: { type: String },
  LastSectionButtonHref: { type: String },

}, {
    // additional settings for Schema constructor function (class)
    timestamps: true,
  });


const Marques = mongoose.model("Marques", marquesSchema);


module.exports = Marques;