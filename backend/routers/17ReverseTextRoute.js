
const { Router } = require('express')
const { getResult } = require('../controllers/17ReverseTextCont')

const router = Router();

router.post('/', getResult)

module.exports = router