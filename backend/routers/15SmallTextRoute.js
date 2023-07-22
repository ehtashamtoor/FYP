
const { Router } = require('express')
const { getResult } = require('../controllers/15SmallTextCont')

const router = Router();

router.post('/', getResult)

module.exports = router