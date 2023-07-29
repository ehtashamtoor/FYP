const axios = require("axios");

const getResult = async (req, res) => {
  const { text, lang } = req.body;
  // console.log(req.body);

  const options = {
    method: "POST",
    url: "https://paraphrasing-and-rewriter-api.p.rapidapi.com/rewrite-light",
    headers: {
      "content-type": "application/json",
      "X-RapidAPI-Key": process.env.paraphrasingRewriterKey,
      "X-RapidAPI-Host": process.env.paraphrasingRewriterHost,
    },
    data: {
      from: lang,
      text: text,
    },
  };
  try {
    const response = await axios.request(options);
    // console.log(response.data);
    res.send({ result: response.data, success: true });
  } catch (error) {
    console.error(error);
    res.send({ success: false, message: error.message });
  }
};

module.exports = {
  getResult,
};
