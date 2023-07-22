
var SpellChecker = require('simple-spellchecker');

const getResult = (req, res) => {

    text = req.body.text;
    console.log(text);

    let originalText = text.split(" ");

    // text = text.match(/\w+(?:-'\w+)*/g);
    text = text.split(" ");

    let WordsCorrection = [];

    SpellChecker.getDictionary("en-GB", (err, dictionary) => {

        text.map((word, i) => {
            let correction;
            if (!err) {
                if (word.includes(".")) {
                    word = word.replace(".", "");
                    correction = dictionary.checkAndSuggest(word);
                    correction.word = word + ".";
                    WordsCorrection.push(correction);
                } else {
                    correction = dictionary.checkAndSuggest(word);
                    correction.word = word;
                    WordsCorrection.push(correction);
                }
            }
        })
        console.log(WordsCorrection);
        res.json(WordsCorrection);
    });
}

module.exports = {
    getResult
}