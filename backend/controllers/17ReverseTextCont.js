let upsidedown = require('upsidedown');

const getResult = (req, res) => {

    // console.log(req.body);
    text = req.body.text;

    text = upsidedown(text).split("").reverse().join("");
    text = text.split("").reverse().join("");

    console.log(text);

    res.json(text);
}

module.exports = {
    getResult
}