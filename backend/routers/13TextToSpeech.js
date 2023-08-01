const { Router } = require("express");
const { getResult } = require("../controllers/13TextToSpeech");

const router = Router();

router.post("/", getResult);

module.exports = router;
