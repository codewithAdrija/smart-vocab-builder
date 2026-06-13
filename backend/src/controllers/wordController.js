const Word = require("../models/Word");
const getWordData = require("../services/dictionaryService");

const addWord = async (req, res) => {
  try {
    const { word } = req.body;

    const normalizedWord = word.trim().toLowerCase();

    const existingWord = await Word.findOne({
      word: normalizedWord,
    });

    if (existingWord) {
      return res.status(400).json({
        message: "Word already exists",
      });
    }

    const wordData = await getWordData(normalizedWord);

    const savedWord = await Word.create({
      word: normalizedWord,
      definition: wordData.definition,
      example: wordData.example,
    });

    res.status(201).json(savedWord);
  } catch (error) {
  console.log("ERROR:", error);

  res.status(500).json({
    message: error.message,
  });
}
};

module.exports = {
  addWord,
};