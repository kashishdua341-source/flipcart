const express = require ('express');
const {create,login} = require('../Controller/user.controller')

const router = express.Router()

router.post('/register',create)
router.post('/login',login)

module.exports = router