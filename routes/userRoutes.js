const express = require('express');

const Controller = require('../controllers/userController');

const router = express.Router();

router.use(express.json())

router.post('/registration',Controller.registration)

module.exports = router