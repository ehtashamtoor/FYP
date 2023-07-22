
// Imports the Google Cloud client library
const { Translate } = require('@google-cloud/translate').v2;

const getResult = async (req, res) => {

    // console.log(req.body);
    let text = "defense";

    // Instantiates a client

    res.json(req.body)
}

module.exports = {
    getResult
}