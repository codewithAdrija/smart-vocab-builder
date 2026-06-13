const express = require("express");

const router = express.Router();

const { addWord } = require("../controllers/wordController");

router.post("/", addWord);

module.exports = router;