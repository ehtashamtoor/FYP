
const { Router } = require('express')
const { getResult } = require('../controllers/4WordCount')

const router = Router();

router.post('/', getResult)

module.exports = router