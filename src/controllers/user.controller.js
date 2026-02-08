const { User } = require('../models/user');
const {
  createUserSchema,
  updateUserSchema,
} = require('../validations/user.validation');

const bcrypt = require('bcryptjs');

class UserController {
  // -----------------------------
  // Creación de usuario
  // POST /users
  // -----------------------------
  static async create(req, res, next) {
    try {
      const { error, value } = createUserSchema.validate(req.body);

      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
      }

      const { name, email, password } = value;

      const exists = await User.findOne({ where: { email } });

      if (exists) {
        return res.status(409).json({
          success: false,
          message: 'Correo electrónico ya registrado.',
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
      });

      return res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente.',
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // Obtenemos todos los usuarios
  // GET /users
  // -----------------------------
  static async findAll(req, res, next) {
    try {
      const users = await User.findAll({
        attributes: { exclude: ['password'] },
        order: [['id', 'DESC']],
      });

      return res.json({
        success: true,
        data: users,
      });
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // Obtenemos un usuario por ID
  // GET /users/:id
  // -----------------------------
  static async findById(req, res, next) {
    try {
      const user = await User.findByPk(req.params.id, {
        attributes: { exclude: ['password'] }, //Aqui excluyo el campo password para no exponer información (así este hasheada)
      });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado.',
        });
      }

      return res.json({
        success: true,
        data: user,
      });
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // Actualizamos un usuario por ID
  // PUT /users/:id
  // -----------------------------
  static async update(req, res, next) {
    try {
      const { error, value } = updateUserSchema.validate(req.body);

      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
      }

      const user = await User.findByPk(req.params.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado.',
        });
      }

      if (value.password) {
        value.password = await bcrypt.hash(value.password, 10);
      }

      await user.update(value);

      return res.json({
        success: true,
        message: 'Usuario actualizado exitosamente.',
      });
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // Borramos un usuario por ID
  // DELETE /users/:id
  // -----------------------------
  static async delete(req, res, next) {
    try {
      const user = await User.findByPk(req.params.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado.',
        });
      }

      await user.destroy();

      return res.json({
        success: true,
        message: 'Usuario eliminado exitosamente.',
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = UserController;
