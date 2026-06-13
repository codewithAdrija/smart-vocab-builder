const mongoose = require("mongoose");

const wordSchema = new mongoose.Schema(
  {
    word: {
      type: String,
      required: true,
      unique: true,
    },

    definition: {
      type: String,
      required: true,
    },

    example: {
      type: String,
      default: "",
    },

    nextReviewDate: {
    type: Date,
    default: Date.now,
    },

    reviewCount: {
    type: Number,
    default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Word", wordSchema);