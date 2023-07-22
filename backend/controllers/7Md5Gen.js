
const crypto = require("crypto")


const getResult = (req, res) => {

    console.log(req.body);

    let txtValue = req.body.text;
    let result = { originalText: req.body.text };

    // creating md5 
    const md5 = crypto.createHmac('md5', "").update(txtValue).digest('hex')

    result.md5 = md5;


    // creating base64
    const base64 = Buffer.from(txtValue, "utf8").toString('base64');

    result.base64 = base64;


    // creating sha1
    const sha1 = crypto.createHmac('sha1', "").update(txtValue).digest('hex')

    result.sha1 = sha1;

    res.json(result);
}

module.exports = {
    getResult
}