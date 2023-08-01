const { default: axios } = require("axios");

const getResult = async (req, res) => {
  //   console.log(req.body);
//   const { text, r, lang } = req.body;

//   const encodedParams = new URLSearchParams();
//   encodedParams.set("src", text);
//   encodedParams.set("hl", lang);
//   encodedParams.set("r", r);
//   encodedParams.set("c", "mp3");
//   encodedParams.set("f", "8khz_8bit_mono");

//   const options = {
//     method: "POST",
//     url: "https://voicerss-text-to-speech.p.rapidapi.com/",
//     params: { key: "4d6feac7c2ab4e28b8e479b470562f7abb" },
//     headers: {
//       "content-type": "application/x-www-form-urlencoded",
//       "X-RapidAPI-Key": "6716fd4971msh5f1ad7b5ba87dd6p136f49jsnb152367a48eb",
//       "X-RapidAPI-Host": "voicerss-text-to-speech.p.rapidapi.com",
//     },
//     data: encodedParams,
//   };

//   try {
//     const response = await axios.request(options);
//     // console.log(response.data);
//     res.send({ result: response.data, success: true });
//   } catch (error) {
//     console.error(error);
//     res.send({ success: false, message: error.message });
//   }
};

module.exports = {
  getResult,
};
