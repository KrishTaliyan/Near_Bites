const Joi = require("joi");


// ================= REGISTER VALIDATION =================

const registerSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),

  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required(),

  password: Joi.string()
    .min(8)
    .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])"))
    .required()
    .messages({
      "string.pattern.base":
        "Password must contain uppercase, lowercase and number",
    }),

  phone: Joi.string().pattern(/^[0-9]{10}$/).required(),
});


// ================= LOGIN VALIDATION =================

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});


module.exports = {
  registerSchema,
  loginSchema,
};