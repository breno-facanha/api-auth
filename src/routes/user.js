const express = require('express');
const router = express.Router();
const middlewareUser = require('../middlewares/user');
const controllerUser = require('../controllers/user');

router.post('/register', 
    middlewareUser.validateUser, 
    controllerUser.createUser
)

module.exports = router;