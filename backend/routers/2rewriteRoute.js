
const { Router } = require('express')
const { getResult } = require('../controllers/2ReWrite')

const router = Router();

router.post('/', getResult)

module.exports = router