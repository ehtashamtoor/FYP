
const { Router } = require("express");
const { getResult } = require("../controllers/11engtoengCon");

const router = Router();

router.post('/', getResult)

module.exports = router
