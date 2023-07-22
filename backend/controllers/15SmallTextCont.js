let upsidedown = require('upsidedown');

const getResult = (req, res) => {

    // console.log(req.body);
    let text = req.body.text;
    let code = req.body.code;
    
    if (code === "ud") {
        text = upsidedown(text).split("").reverse().join("");
    } else if (code === "mb") {
        text = text.split("").reverse().join("");
    }

    console.log(text);

    res.json(text);
}

module.exports = {
    getResult
}