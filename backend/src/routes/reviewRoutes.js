const express = require("express");

const router = express.Router();

const {
  getDueWords,
  reviewWord,
} = require("../controllers/reviewController");

router.get("/", getDueWords);

router.patch("/:id", reviewWord);

module.exports = router;