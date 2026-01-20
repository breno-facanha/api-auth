const express = require('express');
const router = express.Router();
const middlewareAuth = require('../middlewares/auth');
const controllerAuth = require('../controllers/auth');

router.post('/login', 
    middlewareAuth.validateUser,
    controllerAuth.login
)

router.get('/validate-token',
    controllerAuth.tokenValidation
);

router.post('/refresh-token',
    controllerAuth.refreshToken
);

module.exports = router;