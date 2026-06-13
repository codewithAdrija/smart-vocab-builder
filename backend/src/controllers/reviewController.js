const Word = require("../models/Word");

const getDueWords = async (req, res) => {
  try {
    const words = await Word.find({
      nextReviewDate: {
        $lte: new Date(),
      },
    });

    res.json(words);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const reviewWord = async (req, res) => {
  try {
    const { id } = req.params;
    const { result, devMode } = req.body;

    const word = await Word.findById(id);

    if (!word) {
      return res.status(404).json({
        message: "Word not found",
      });
    }

    let nextDate = new Date();

    if (devMode) {
      if (result === "right") {
        nextDate.setMinutes(nextDate.getMinutes() + 3);
      } else {
        nextDate.setMinutes(nextDate.getMinutes() + 1);
      }
    } else {
      if (result === "right") {
        nextDate.setDate(nextDate.getDate() + 3);
      } else {
        nextDate.setDate(nextDate.getDate() + 1);
      }
    }

    word.nextReviewDate = nextDate;

    if (result === "right") {
      word.reviewCount += 1;
    }

    await word.save();

    res.json(word);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDueWords,
  reviewWord,
};