const Joi = require('joi');


// En este archivo defino los esquemas de validación para la creación y actualización de usuarios utilizando Joi.
const createUserSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),

  email: Joi.string()
    .email()
    .max(150)
    .required(),

  password: Joi.string()
    .min(8)
    .max(128)
    .required(),
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(2).max(100),

  email: Joi.string()
    .email()
    .max(150),

  password: Joi.string()
    .min(8)
    .max(128),
}).min(1);

module.exports = {
  createUserSchema,
  updateUserSchema,
};
