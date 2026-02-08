const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models/user');
const { registerSchema, loginSchema } = require('../validations/auth.validation');

class AuthController {
  // -----------------------------
  // Register nuevo usuario
  // POST /auth/register
  // -----------------------------
  static async register(req, res, next) {
    try {

      // Validamos la entrada usando Joi
      const { error, value } = registerSchema.validate(req.body);

      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
      }

      const { name, email, password } = value;

      // Checamos si el email ya está registrado
      const existingUser = await User.findOne({ where: { email } });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Correo electrónico ya registrado.',
        });
      }

      // Hasheamos la contraseña antes de guardar el usuario el 10 es porque es el número de rondas de sal, lo probé con 5
      //  y funciona pero 10 es más seguro y no afecta mucho el rendimiento en este caso.
      const hashedPassword = await bcrypt.hash(password, 10);

      // creamos el usuario en la base de datos
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
      });

      return res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente.',
      });
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // Login de usuario
  // POST /auth/login
  // -----------------------------
 static async login(req, res, next) {
  try {
    // Validamos el request usando Joi
    const { error, value } = loginSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message, // Mensaje de que todo salió ok
      });
    }

    const { email, password } = value;

    // Buscamos al usuario en la base de datos
    const user = await User.findOne({ where: { email } });

    // Si no existe, devolvemos error genérico para no filtrar información
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas.',
      });
    }

    // Comparamos la contraseña enviada con el hash guardado
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas.',
      });
    }

    // Generamos JWT con datos esenciales
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' } // Expiración del token, probé con 1 minuto y funciona
      //También probé con 1hr y todo va excelente. 
    );

    // Respondemos con éxito y token
    return res.status(200).json({
      success: true,
      message: 'Login exitoso.',
      token,
    });
  } catch (err) {
    // Pasamos cualquier error al middleware de manejo de errores
    next(err);
  }
}

}

module.exports = AuthController;
