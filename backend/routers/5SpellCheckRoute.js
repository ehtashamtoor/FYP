
const { Router } = require('express')
const { getResult } = require('../controllers/5SpellCheckCont')

const router = Router();

router.post('/', getResult)

module.exports = router