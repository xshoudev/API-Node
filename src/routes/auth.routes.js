const express = require('express');
const AuthController = require('../controllers/auth.controller');

const router = express.Router();

//Rutas/endpoints de autenticación
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

module.exports = router;
