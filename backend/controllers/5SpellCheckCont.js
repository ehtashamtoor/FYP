
var path = require('path');
var SpellChecker = require('simple-spellchecker');

// Bundled, pre-extracted dictionary: the library would otherwise unzip into
// node_modules at runtime, which is read-only on Vercel.
const DICTIONARIES_DIR = path.join(__dirname, '..', 'dictionaries');

const getResult = (req, res) => {

    text = req.body.text;
    console.log(text);

    let originalText = text.split(" ");

    // text = text.match(/\w+(?:-'\w+)*/g);
    text = text.split(" ");

    let WordsCorrection = [];

    SpellChecker.getDictionary("en-GB", DICTIONARIES_DIR, (err, dictionary) => {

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