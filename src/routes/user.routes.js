const express = require('express');
const UserController = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

// Todas las rutas de usuarios requieren autenticación con JWT
router.use(authMiddleware);

//Rutas /Users
router.post('/create', UserController.create);
router.get('/', UserController.findAll);
router.get('/:id', UserController.findById);
router.put('/:id', UserController.update);
router.delete('/:id', UserController.delete);

module.exports = router;
