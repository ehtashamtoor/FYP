
const { Router } = require("express");
const { getResult } = require("../controllers/7Md5Gen");

const router = Router();

router.post('/', getResult)

module.exports = router
